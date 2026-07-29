import { NextResponse } from "next/server";
import { Resend } from "resend";

import {
  buildQuoteRequestAcknowledgementEmail,
  buildQuoteRequestNotificationEmail,
} from "@/lib/emails/quote-emails";
import { quoteSchema } from "@/lib/forms/quote-schema";
import { getSite } from "@/lib/data/repositories/site";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxFiles = 5;
const maxBytesPerFile = 8 * 1024 * 1024;

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 120) || "photo.jpg";
}

function getSubmittedFiles(formData: FormData) {
  return (formData.getAll("photos").filter((value) => value instanceof File) as File[]).filter(
    (file) => file.size > 0 && Boolean(file.name),
  );
}

export async function POST(req: Request) {
  try {
    const site = getSite();
    const formData = await req.formData();

    const input = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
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

    const files = getSubmittedFiles(formData);
    if (files.length > maxFiles) {
      return NextResponse.json(
        { ok: false, error: `Max ${maxFiles} images allowed.` },
        { status: 400 },
      );
    }

    for (const file of files) {
      if (!allowedMimeTypes.has(file.type)) {
        return NextResponse.json(
          { ok: false, error: "Only jpg, png, webp images are allowed." },
          { status: 400 },
        );
      }
      if (file.size > maxBytesPerFile) {
        return NextResponse.json(
          { ok: false, error: "Each image must be 8MB or smaller." },
          { status: 400 },
        );
      }
    }

    const emailAttachments: {
      filename: string;
      content: string;
      contentType: string;
      contentId: string;
      bytes: Buffer;
    }[] = [];
    for (const [index, file] of files.entries()) {
      const bytes = Buffer.from(await file.arrayBuffer());
      emailAttachments.push({
        filename: sanitizeFilename(file.name),
        content: bytes.toString("base64"),
        contentType: file.type,
        contentId: `customer-photo-${index + 1}`,
        bytes,
      });
    }

    const bucket = process.env.SUPABASE_QUOTE_UPLOAD_BUCKET ?? "quote-uploads";
    const supabase = getSupabaseAdmin();

    if (supabase && emailAttachments.length > 0) {
      try {
        for (const attachment of emailAttachments) {
          const date = new Date().toISOString().slice(0, 10);
          const path = `quotes/${date}/${crypto.randomUUID()}-${attachment.filename}`;
          await supabase.storage.from(bucket).upload(path, attachment.bytes, {
            contentType: attachment.contentType,
            upsert: false,
          });
        }
      } catch {
        // Storage is optional; email attachments still go out.
      }
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return NextResponse.json(
        { ok: false, error: "Email delivery is not configured. Add RESEND_API_KEY on the server." },
        { status: 500 },
      );
    }

    const resendFrom = process.env.RESEND_FROM ?? "ALKC Quotes <onboarding@resend.dev>";
    const quoteToEmail = process.env.QUOTE_TO_EMAIL?.trim() || site.contact.email;
    const resend = new Resend(resendApiKey);

    const notificationHtml = buildQuoteRequestNotificationEmail({
      site,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      area: parsed.data.area,
      message: parsed.data.message,
      photoContentIds: emailAttachments.map((attachment) => attachment.contentId),
    });

    const notification = await resend.emails.send({
      from: resendFrom,
      to: [quoteToEmail],
      replyTo: parsed.data.email,
      subject: `New Quote Request — ${parsed.data.name} (${parsed.data.area})`,
      html: notificationHtml,
      attachments: emailAttachments.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content,
        contentType: attachment.contentType,
        contentId: attachment.contentId,
      })),
    });

    if (notification.error) {
      return NextResponse.json(
        { ok: false, error: notification.error.message || "Email delivery failed." },
        { status: 500 },
      );
    }

    const acknowledgementHtml = buildQuoteRequestAcknowledgementEmail({
      site,
      name: parsed.data.name,
    });

    const acknowledgement = await resend.emails.send({
      from: resendFrom,
      to: [parsed.data.email],
      replyTo: site.contact.email,
      subject: "We received your quote request — Al Khazna Carpentry",
      html: acknowledgementHtml,
    });

    return NextResponse.json({
      ok: true,
      acknowledgementSent: !acknowledgement.error,
      acknowledgementError: acknowledgement.error?.message ?? null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Submission failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
