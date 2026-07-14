import { NextResponse } from "next/server";
import { Resend } from "resend";

import { quoteSchema } from "@/lib/forms/quote-schema";
import { getSite } from "@/lib/data/repositories/site";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxFiles = 5;
const maxBytesPerFile = 8 * 1024 * 1024;

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 120);
}

export async function POST(req: Request) {
  const site = getSite();
  const formData = await req.formData();

  const input = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    area: String(formData.get("area") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid form data.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const files = formData.getAll("photos").filter((v) => v instanceof File) as File[];
  if (files.length > maxFiles) {
    return NextResponse.json(
      { ok: false, error: `Max ${maxFiles} images allowed.` },
      { status: 400 },
    );
  }

  for (const file of files) {
    if (!allowedMimeTypes.has(file.type)) {
      return NextResponse.json({ ok: false, error: "Only jpg, png, webp images are allowed." }, { status: 400 });
    }
    if (file.size > maxBytesPerFile) {
      return NextResponse.json(
        { ok: false, error: "Each image must be 8MB or smaller." },
        { status: 400 },
      );
    }
  }

  const bucket = process.env.SUPABASE_QUOTE_UPLOAD_BUCKET ?? "quote-uploads";
  const supabase = getSupabaseAdmin();
  const uploaded: { name: string; url: string }[] = [];

  if (supabase && files.length > 0) {
    for (const file of files) {
      const date = new Date().toISOString().slice(0, 10);
      const path = `quotes/${date}/${crypto.randomUUID()}-${sanitizeFilename(file.name)}`;
      const bytes = Buffer.from(await file.arrayBuffer());

      const uploadRes = await supabase.storage.from(bucket).upload(path, bytes, {
        contentType: file.type,
        upsert: false,
      });

      if (uploadRes.error) {
        return NextResponse.json({ ok: false, error: "Upload failed." }, { status: 500 });
      }

      const signed = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 60 * 24 * 7);
      if (signed.error || !signed.data?.signedUrl) {
        return NextResponse.json({ ok: false, error: "Upload link failed." }, { status: 500 });
      }

      uploaded.push({ name: file.name, url: signed.data.signedUrl });
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({ ok: false, error: "Email delivery is not configured." }, { status: 500 });
  }

  const resendFrom = process.env.RESEND_FROM ?? "ALKC Quotes <onboarding@resend.dev>";
  const resend = new Resend(resendApiKey);

  const htmlLines: string[] = [
    `<h2>New Quote Request</h2>`,
    `<p><strong>Name:</strong> ${parsed.data.name}</p>`,
    `<p><strong>Phone:</strong> ${parsed.data.phone}</p>`,
    `<p><strong>Service:</strong> ${parsed.data.service}</p>`,
    `<p><strong>Area:</strong> ${parsed.data.area}</p>`,
    `<p><strong>Message:</strong><br/>${parsed.data.message.replace(/\n/g, "<br/>")}</p>`,
    `<hr/>`,
  ];

  if (files.length > 0 && !supabase) {
    htmlLines.push(`<p><strong>Images:</strong> received, but storage is not configured on the server.</p>`);
  }

  if (uploaded.length > 0) {
    htmlLines.push(`<p><strong>Uploaded images (7-day links):</strong></p>`);
    htmlLines.push(`<ul>`);
    for (const item of uploaded) {
      htmlLines.push(`<li><a href="${item.url}">${item.name}</a></li>`);
    }
    htmlLines.push(`</ul>`);
  }

  const subject = `New Quote Request — ${parsed.data.service}`;

  const res = await resend.emails.send({
    from: resendFrom,
    to: [site.contact.email],
    subject,
    html: htmlLines.join(""),
  });

  if (res.error) {
    return NextResponse.json({ ok: false, error: "Email delivery failed." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
