import "server-only";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type ContactSubmission = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export function renderContactEmail({ name, email, phone, message }: ContactSubmission) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : null;
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const html = `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
            <tr>
              <td style="background:linear-gradient(135deg,#3b82f6,#8b5cf6);padding:28px 32px;">
                <span style="color:#ffffff;font-size:18px;font-weight:700;letter-spacing:-0.3px;">AK Agency</span>
                <div style="color:rgba(255,255,255,0.85);font-size:13px;margin-top:2px;">Nouvelle demande de contact</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                  <tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;width:90px;">Nom</td>
                    <td style="padding:6px 0;color:#111827;font-size:14px;font-weight:600;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;">Email</td>
                    <td style="padding:6px 0;color:#111827;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#3b82f6;text-decoration:none;">${safeEmail}</a></td>
                  </tr>
                  ${
                    safePhone
                      ? `<tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;">Téléphone</td>
                    <td style="padding:6px 0;color:#111827;font-size:14px;"><a href="tel:${safePhone}" style="color:#3b82f6;text-decoration:none;">${safePhone}</a></td>
                  </tr>`
                      : ""
                  }
                </table>
                <div style="border-top:1px solid #e5e7eb;padding-top:20px;">
                  <div style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Message</div>
                  <div style="color:#1f2937;font-size:14px;line-height:1.6;white-space:pre-wrap;">${safeMessage}</div>
                </div>
                <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:28px;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 24px;border-radius:10px;">
                  Répondre à ${safeName}
                </a>
              </td>
            </tr>
          </table>
          <div style="color:#9ca3af;font-size:12px;margin-top:16px;">Envoyé depuis le formulaire de contact d&#39;akagency.fr</div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "Nouvelle demande de contact — AK Agency",
    "",
    `Nom: ${name}`,
    `Email: ${email}`,
    phone ? `Téléphone: ${phone}` : null,
    "",
    "Message:",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return { html, text };
}
