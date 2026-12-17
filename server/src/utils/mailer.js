import nodemailer from 'nodemailer';

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildEmailHtml({ title, subtitle, rows }) {
  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;font-weight:600;color:#12304F;border-bottom:1px solid #EAF3FF;width:140px;">${escapeHtml(
            label
          )}</td>
          <td style="padding:10px 14px;color:#5B6B7F;border-bottom:1px solid #EAF3FF;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#EAF3FF;padding:24px;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #CFE3FF;">
        <div style="background:linear-gradient(135deg,#12304F,#1E5EFF);padding:20px 24px;color:#FFFFFF;">
          <h2 style="margin:0;font-size:20px;">${escapeHtml(title)}</h2>
          <p style="margin:6px 0 0;font-size:13px;color:#EAF3FF;">${escapeHtml(subtitle)}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${rowsHtml}</table>
      </div>
    </div>
  `;
}

export async function sendNotificationEmail({ to, subject, html, attachments = [] }) {
  const transporter = createTransporter();
  const recipient = to || process.env.CONTACT_EMAIL || 'hello@insicle.example.com';
  const from = process.env.MAIL_FROM || '"INSICLE Website" <notifications@insicle.example.com>';

  if (!transporter) {
    console.log(`[MAILER DEV PREVIEW] To: ${recipient} | Subject: ${subject} | Attachments: ${attachments.length}`);
    return { previewOnly: true };
  }

  return transporter.sendMail({
    from,
    to: recipient,
    subject,
    html,
    attachments,
  });
}
