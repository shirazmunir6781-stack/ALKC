import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { buildQuoteDeliveryEmail } from "@/lib/emails/quote-emails";
import { getSite } from "@/lib/data/repositories/site";

export const runtime = "nodejs";

const allowedMimeTypes = new Set(["application/pdf"]);
const maxFiles = 5;
const maxBytesPerFile = 12 * 1024 * 1024;

const fieldsSchema = z.object({
  clientName: z.string().trim().min(2).max(80),
  clientEmail: z.string().trim().email().max(120),
  projectSummary: z.string().trim().max(500).optional(),
  note: z.string().trim().max(2000).optional(),
});

function getQuotePdfs(formData: FormData) {
  return (formData.getAll("quotePdfs").filter((value) => value instanceof File) as File[]).filter(
    (file) => file.size > 0 && Boolean(file.name),
  );
}

function isPdfFile(file: File) {
  if (allowedMimeTypes.has(file.type)) return true;
  // Some browsers send an empty MIME type for PDFs.
  return file.name.toLowerCase().endsWith(".pdf");
}

export async function POST(req: Request) {
  try {
    const site = getSite();
    const formData = await req.formData();

    const parsed = fieldsSchema.safeParse({
      clientName: String(formData.get("clientName") ?? ""),
      clientEmail: String(formData.get("clientEmail") ?? ""),
      projectSummary: String(formData.get("projectSummary") ?? "") || undefined,
      note: String(formData.get("note") ?? "") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid form data.", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const files = getQuotePdfs(formData);
    if (files.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Attach at least one quote PDF." },
        { status: 400 },
      );
    }
    if (files.length > maxFiles) {
      return NextResponse.json(
        { ok: false, error: `Max ${maxFiles} quote PDFs allowed.` },
        { status: 400 },
      );
    }

    const attachments: {
      filename: string;
      content: string;
      contentType: string;
    }[] = [];

    for (const [index, file] of files.entries()) {
      if (!isPdfFile(file)) {
        return NextResponse.json(
          { ok: false, error: "Only PDF quote files are allowed." },
          { status: 400 },
        );
      }
      if (file.size > maxBytesPerFile) {
        return NextResponse.json(
          { ok: false, error: "Each quote PDF must be 12MB or smaller." },
          { status: 400 },
        );
      }

      attachments.push({
        filename: files.length === 1 ? "ALKC-Quotation.pdf" : `ALKC-Quotation-${index + 1}.pdf`,
        content: Buffer.from(await file.arrayBuffer()).toString("base64"),
        contentType: "application/pdf",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return NextResponse.json(
        { ok: false, error: "Email delivery is not configured. Add RESEND_API_KEY on the server." },
        { status: 500 },
      );
    }

    const resendFrom = process.env.RESEND_FROM ?? "ALKC Quotes <onboarding@resend.dev>";
    const resend = new Resend(resendApiKey);

    const html = buildQuoteDeliveryEmail({
      site,
      clientName: parsed.data.clientName,
      projectSummary: parsed.data.projectSummary,
      note: parsed.data.note,
      pdfCount: attachments.length,
    });

    const result = await resend.emails.send({
      from: resendFrom,
      to: [parsed.data.clientEmail],
      replyTo: site.contact.email,
      subject: `Your ALKC quotation — ${parsed.data.clientName}`,
      html,
      attachments: attachments.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content,
        contentType: attachment.contentType,
      })),
    });

    if (result.error) {
      return NextResponse.json(
        { ok: false, error: result.error.message || "Quote email delivery failed." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Submission failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
