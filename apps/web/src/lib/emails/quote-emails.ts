import type { SiteConfig } from "@/content/site";

const COLORS = {
  primary: "#1B3A2D",
  accent: "#BFA06A",
  cream: "#F4F0E8",
  text: "#1A1A1A",
  muted: "#5C584F",
  white: "#FFFFFF",
  line: "rgba(191,160,106,0.35)",
};

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMultiline(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br/>");
}

function emailShell(props: {
  site: SiteConfig;
  preheader: string;
  title: string;
  eyebrow: string;
  bodyHtml: string;
}) {
  const year = new Date().getFullYear();
  const phones = props.site.contact.phones.map(escapeHtml).join(" · ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(props.title)}</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.cream};color:${COLORS.text};font-family:Georgia,'Times New Roman',serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(props.preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.cream};padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:${COLORS.white};border:1px solid ${COLORS.line};border-radius:28px;overflow:hidden;">
          <tr>
            <td style="background:${COLORS.primary};padding:28px 32px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
                ${escapeHtml(props.eyebrow)}
              </div>
              <div style="padding-top:14px;font-size:30px;line-height:1.1;letter-spacing:-0.03em;color:${COLORS.cream};font-weight:700;">
                Al Khazna Carpentry
              </div>
              <div style="padding-top:8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:rgba(244,240,232,0.78);">
                ${escapeHtml(props.site.tagline)} · Musaffah, Abu Dhabi · Since 1990
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              ${props.bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background:${COLORS.primary};padding:24px 32px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:rgba(244,240,232,0.82);">
                <strong style="color:${COLORS.accent};">Al Khazna Carpentry (ALKC)</strong><br/>
                ${escapeHtml(props.site.location.addressLine)}<br/>
                ${escapeHtml(props.site.location.cityCountry)}<br/>
                ${phones}<br/>
                <a href="mailto:${escapeHtml(props.site.contact.email)}" style="color:${COLORS.accent};text-decoration:none;">${escapeHtml(props.site.contact.email)}</a>
                ·
                <a href="${escapeHtml(props.site.contact.whatsappUrl)}" style="color:${COLORS.accent};text-decoration:none;">WhatsApp ${escapeHtml(props.site.contact.whatsappDisplay)}</a>
              </div>
              <div style="padding-top:14px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:rgba(244,240,232,0.48);">
                © ${year} ALKC · Custom woodwork across the UAE
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function detailRow(label: string, valueHtml: string) {
  return `<tr>
    <td style="padding:12px 0;border-bottom:1px solid ${COLORS.line};vertical-align:top;width:34%;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
      ${escapeHtml(label)}
    </td>
    <td style="padding:12px 0;border-bottom:1px solid ${COLORS.line};font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${COLORS.text};">
      ${valueHtml}
    </td>
  </tr>`;
}

function embeddedImagesHtml(contentIds: string[]) {
  if (contentIds.length === 0) return "";

  return `
    <div style="margin-top:24px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
        Photos
      </div>
      ${contentIds
        .map(
          (contentId) => `
        <div style="margin-top:12px;padding:10px;border:1px solid ${COLORS.line};border-radius:18px;background:${COLORS.cream};">
          <img src="cid:${escapeHtml(contentId)}" alt="" width="560" style="display:block;width:100%;max-width:560px;height:auto;border:0;outline:none;text-decoration:none;border-radius:12px;" />
        </div>`,
        )
        .join("")}
    </div>`;
}

export function buildQuoteRequestNotificationEmail(props: {
  site: SiteConfig;
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
  photoContentIds: string[];
}) {
  const bodyHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
      New enquiry
    </div>
    <h1 style="margin:12px 0 0;font-size:28px;line-height:1.15;letter-spacing:-0.03em;color:${COLORS.primary};">
      Quote request from ${escapeHtml(props.name)}
    </h1>
    <p style="margin:14px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${COLORS.muted};">
      A new carpentry enquiry has arrived from the website. Review the details below and reply with a formal quote PDF when ready.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
      ${detailRow("Client", escapeHtml(props.name))}
      ${detailRow("Email", `<a href="mailto:${escapeHtml(props.email)}" style="color:${COLORS.primary};text-decoration:none;font-weight:600;">${escapeHtml(props.email)}</a>`)}
      ${detailRow("Phone", `<a href="tel:${escapeHtml(props.phone)}" style="color:${COLORS.primary};text-decoration:none;font-weight:600;">${escapeHtml(props.phone)}</a>`)}
      ${detailRow("Area", escapeHtml(props.area))}
      ${detailRow(
        "Photos",
        props.photoContentIds.length > 0
          ? `${props.photoContentIds.length} shown below`
          : "None provided",
      )}
    </table>
    <div style="margin-top:24px;padding:18px 20px;border:1px solid ${COLORS.line};border-radius:18px;background:${COLORS.cream};">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
        Project message
      </div>
      <div style="padding-top:10px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.text};">
        ${formatMultiline(props.message)}
      </div>
    </div>
    ${embeddedImagesHtml(props.photoContentIds)}
    <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:${COLORS.muted};">
      Tip: use <strong style="color:${COLORS.primary};">CMS → Send Quote</strong> to reply with a professional quote email and attach the quote PDF.
    </p>
  `;

  return emailShell({
    site: props.site,
    preheader: `New quote request from ${props.name} in ${props.area}`,
    title: `Quote request — ${props.name}`,
    eyebrow: "Website quote request",
    bodyHtml,
  });
}

export function buildQuoteRequestAcknowledgementEmail(props: {
  site: SiteConfig;
  name: string;
}) {
  const firstName = props.name.trim().split(/\s+/)[0] || props.name;
  const bodyHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
      Request received
    </div>
    <h1 style="margin:12px 0 0;font-size:28px;line-height:1.15;letter-spacing:-0.03em;color:${COLORS.primary};">
      Thank you, ${escapeHtml(firstName)}.
    </h1>
    <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.muted};">
      We have received your carpentry enquiry. Our team will review your details and prepare a clear, formal quotation for your project.
    </p>
    <div style="margin-top:24px;padding:22px 22px 20px;border-radius:20px;background:${COLORS.primary};">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
        What happens next
      </div>
      <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.cream};">
        Your formal quote will be sent as a <strong style="color:${COLORS.accent};">PDF attachment</strong> by email, so you can review pricing, scope, and notes in one clear document.
      </p>
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;">
      <tr>
        <td style="padding:14px 16px;border:1px solid ${COLORS.line};border-radius:16px;background:${COLORS.cream};">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:${COLORS.muted};">
            Typical response time: within 24 hours on working days.<br/>
            Workshop hours: ${escapeHtml(props.site.contact.hours)}
          </div>
        </td>
      </tr>
    </table>
    <p style="margin:22px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.muted};">
      If you need to add more details or photos meanwhile, reply to this email or WhatsApp us on
      <a href="${escapeHtml(props.site.contact.whatsappUrl)}" style="color:${COLORS.primary};font-weight:600;text-decoration:none;">${escapeHtml(props.site.contact.whatsappDisplay)}</a>.
    </p>
    <p style="margin:22px 0 0;font-size:16px;line-height:1.5;color:${COLORS.primary};">
      With care,<br/>
      <span style="font-style:italic;">The ALKC team</span>
    </p>
  `;

  return emailShell({
    site: props.site,
    preheader: "We received your enquiry. Your formal quote will arrive as an attached PDF.",
    title: "We received your quote request",
    eyebrow: "Quote acknowledgement",
    bodyHtml,
  });
}

export function buildQuoteDeliveryEmail(props: {
  site: SiteConfig;
  clientName: string;
  projectSummary?: string;
  note?: string;
  pdfCount: number;
}) {
  const firstName = props.clientName.trim().split(/\s+/)[0] || props.clientName;
  const pdfLabel =
    props.pdfCount === 1 ? "quotation PDF" : `${props.pdfCount} quotation PDFs`;

  const bodyHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
      Formal quotation
    </div>
    <h1 style="margin:12px 0 0;font-size:28px;line-height:1.15;letter-spacing:-0.03em;color:${COLORS.primary};">
      Your ALKC quote, ${escapeHtml(firstName)}.
    </h1>
    <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.muted};">
      Please find your formal ${escapeHtml(pdfLabel)} attached to this email. Open the PDF to review pricing, scope, and project notes at your convenience.
    </p>
    ${
      props.projectSummary
        ? `<div style="margin-top:20px;padding:16px 18px;border-left:3px solid ${COLORS.accent};background:${COLORS.cream};">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">Project</div>
            <div style="padding-top:8px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${COLORS.text};">${formatMultiline(props.projectSummary)}</div>
          </div>`
        : ""
    }
    <div style="margin-top:22px;padding:20px 22px;border:1px solid ${COLORS.line};border-radius:18px;background:${COLORS.cream};">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${COLORS.accent};font-weight:700;">
        Attached document
      </div>
      <div style="padding-top:10px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${COLORS.text};">
        ${
          props.pdfCount === 1
            ? "Your official ALKC quotation PDF is attached to this email."
            : `${props.pdfCount} official ALKC quotation PDFs are attached to this email.`
        }
      </div>
    </div>
    ${
      props.note
        ? `<p style="margin:20px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${COLORS.muted};">${formatMultiline(props.note)}</p>`
        : ""
    }
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px;">
      <tr>
        <td style="border-radius:999px;background:${COLORS.primary};">
          <a href="${escapeHtml(props.site.contact.whatsappUrl)}" style="display:inline-block;padding:14px 22px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;color:${COLORS.accent};font-weight:700;">
            Discuss on WhatsApp
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:24px 0 0;font-size:16px;line-height:1.5;color:${COLORS.primary};">
      With care,<br/>
      <span style="font-style:italic;">Al Khazna Carpentry</span>
    </p>
  `;

  return emailShell({
    site: props.site,
    preheader: "Your formal ALKC quotation PDF is attached.",
    title: `Your ALKC quote — ${props.clientName}`,
    eyebrow: "Official quotation",
    bodyHtml,
  });
}
