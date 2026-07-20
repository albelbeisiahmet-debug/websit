const BRAND_COLOR = "#D4AF37";
const BG_COLOR = "#0A0A0A";
const SURFACE_COLOR = "#171717";
const TEXT_COLOR = "#E4E4E7";
const MUTED_COLOR = "#A1A1AA";

function baseLayout(content: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body { margin: 0; padding: 0; background: ${BG_COLOR}; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: ${TEXT_COLOR}; }
  .wrapper { max-width: 600px; margin: 40px auto; background: ${SURFACE_COLOR}; border-radius: 12px; overflow: hidden; }
  .header { background: ${BG_COLOR}; padding: 32px 40px; border-bottom: 1px solid #2A2A2A; }
  .logo { font-size: 20px; font-weight: 700; color: ${BRAND_COLOR}; letter-spacing: 0.5px; }
  .body { padding: 40px; }
  h1 { margin: 0 0 16px; font-size: 24px; font-weight: 600; color: #FFFFFF; }
  p { margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: ${TEXT_COLOR}; }
  .detail-block { background: #0F0F0F; border-radius: 8px; padding: 20px 24px; margin: 24px 0; }
  .detail-row { display: flex; gap: 12px; margin: 8px 0; font-size: 14px; }
  .detail-label { color: ${MUTED_COLOR}; min-width: 100px; }
  .detail-value { color: ${TEXT_COLOR}; word-break: break-word; }
  .btn { display: inline-block; background: ${BRAND_COLOR}; color: #000000; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 14px; margin: 8px 0; }
  .footer { padding: 24px 40px; border-top: 1px solid #2A2A2A; text-align: center; font-size: 12px; color: ${MUTED_COLOR}; }
  .footer a { color: ${BRAND_COLOR}; text-decoration: none; }
</style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <div class="logo">TARGET AGENCY</div>
  </div>
  <div class="body">
    ${content}
  </div>
  <div class="footer">
    &copy; ${new Date().getFullYear()} Target Agency &middot;
    <a href="https://targetagency.com.tr">targetagency.com.tr</a>
  </div>
</div>
</body>
</html>`;
}

function detailRow(label: string, value: string): string {
  return `<div class="detail-row"><span class="detail-label">${label}</span><span class="detail-value">${value}</span></div>`;
}

// ─── Contact confirmation (sent to the person who submitted) ──
export function contactConfirmationTemplate(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): string {
  return baseLayout(`
    <h1>We got your message</h1>
    <p>Hi ${escapeHtml(data.name)},</p>
    <p>Thank you for reaching out to Target Agency. We've received your message and will get back to you within 1–2 business days.</p>
    <div class="detail-block">
      ${detailRow("Subject", escapeHtml(data.subject ?? "General inquiry"))}
      ${detailRow("Message", escapeHtml(data.message.slice(0, 300) + (data.message.length > 300 ? "..." : "")))}
    </div>
    <p>If your matter is urgent, you can also reach us at <a href="mailto:info@targetagency.com.tr" style="color: ${BRAND_COLOR}">info@targetagency.com.tr</a>.</p>
    <p>Best regards,<br>The Target Agency Team</p>
  `);
}

// ─── Contact notification (sent to admin) ────────────────────
export function contactNotificationTemplate(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}): string {
  return baseLayout(`
    <h1>New Contact Message</h1>
    <p>A new contact form submission has been received.</p>
    <div class="detail-block">
      ${detailRow("Name", escapeHtml(data.name))}
      ${detailRow("Email", escapeHtml(data.email))}
      ${data.phone ? detailRow("Phone", escapeHtml(data.phone)) : ""}
      ${data.subject ? detailRow("Subject", escapeHtml(data.subject)) : ""}
      ${detailRow("Message", escapeHtml(data.message).replace(/\n/g, "<br>"))}
    </div>
    <a href="mailto:${encodeURIComponent(data.email)}" class="btn">Reply to ${escapeHtml(data.name)}</a>
    <p style="margin-top: 24px; font-size: 13px; color: ${MUTED_COLOR}">
      You can also manage this message in the
      <a href="https://targetagency.com.tr/admin/leads" style="color: ${BRAND_COLOR}">admin dashboard</a>.
    </p>
  `);
}

// ─── Booking confirmation (sent to the person who booked) ────
export function bookingConfirmationTemplate(data: {
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  service?: string;
}): string {
  return baseLayout(`
    <h1>Booking Confirmed</h1>
    <p>Hi ${escapeHtml(data.name)},</p>
    <p>Your consultation has been booked. We look forward to speaking with you.</p>
    <div class="detail-block">
      ${data.service ? detailRow("Service", escapeHtml(data.service)) : ""}
      ${detailRow("Date", escapeHtml(data.date))}
      ${detailRow("Time", escapeHtml(data.timeSlot))}
      ${detailRow("Email", escapeHtml(data.email))}
    </div>
    <p>If you need to reschedule or cancel, please reply to this email at least 24 hours in advance.</p>
    <p>Best regards,<br>The Target Agency Team</p>
  `);
}

// ─── Booking notification (sent to admin) ────────────────────
export function bookingNotificationTemplate(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  date: string;
  timeSlot: string;
  service?: string;
  message?: string;
}): string {
  return baseLayout(`
    <h1>New Booking Request</h1>
    <p>A new consultation has been scheduled.</p>
    <div class="detail-block">
      ${detailRow("Name", escapeHtml(data.name))}
      ${detailRow("Email", escapeHtml(data.email))}
      ${data.phone ? detailRow("Phone", escapeHtml(data.phone)) : ""}
      ${data.company ? detailRow("Company", escapeHtml(data.company)) : ""}
      ${data.service ? detailRow("Service", escapeHtml(data.service)) : ""}
      ${detailRow("Date", escapeHtml(data.date))}
      ${detailRow("Time", escapeHtml(data.timeSlot))}
      ${data.message ? detailRow("Notes", escapeHtml(data.message)) : ""}
    </div>
    <a href="https://targetagency.com.tr/admin/bookings" class="btn">View in Dashboard</a>
  `);
}

// ─── Newsletter welcome ───────────────────────────────────────
export function newsletterWelcomeTemplate(data: {
  email: string;
  name?: string;
  unsubscribeUrl: string;
}): string {
  return baseLayout(`
    <h1>Welcome to the Target Agency newsletter</h1>
    <p>Hi${data.name ? ` ${escapeHtml(data.name)}` : ""},</p>
    <p>You're now subscribed. We'll send you updates on our work, industry insights, and occasional offers — no spam, no noise.</p>
    <p>Best regards,<br>The Target Agency Team</p>
    <p style="margin-top: 32px; font-size: 12px; color: ${MUTED_COLOR}">
      You subscribed with ${escapeHtml(data.email)}.
      <a href="${data.unsubscribeUrl}" style="color: ${BRAND_COLOR}">Unsubscribe</a> at any time.
    </p>
  `);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
