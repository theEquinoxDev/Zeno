import fs from "node:fs";
import path from "node:path";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail =
  process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const resend = resendApiKey ? new Resend(resendApiKey) : null;

function getLogoAttachment() {
  try {
    const logoPath = path.join(process.cwd(), "public", "logo.png");
    if (fs.existsSync(logoPath)) {
      const content = fs.readFileSync(logoPath);
      return [
        {
          filename: "logo.png",
          content,
          contentType: "image/png",
          contentId: "zeno-logo",
        },
      ];
    }
  } catch {
    return [];
  }
  return [];
}

export async function sendOtpEmail(to: string, code: string): Promise<boolean> {
  if (!resend) {
    console.error("[auth-email] Email service is not configured.");
    return false;
  }

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Zeno Verification Code</title>
</head>
<body style="margin:0;padding:0;background:#f5f2ec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f2ec;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
          <tr>
            <td style="padding-bottom:28px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;width:28px;">
                    <img src="cid:zeno-logo" width="28" height="28" style="display:block;width:28px;height:28px;border-radius:4px;border:0;" alt="Zeno" />
                  </td>
                  <td style="padding-left:10px;vertical-align:middle;">
                    <span style="font-family:monospace;font-size:12px;font-weight:700;letter-spacing:0.25em;text-transform:uppercase;color:#003631;">Zeno</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#ffffff;border:1px solid rgba(0,54,49,0.12);padding:36px 36px 32px;">
              <div style="width:28px;height:2px;background:#156874;margin-bottom:24px;"></div>
              <p style="margin:0 0 6px;font-family:monospace;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(0,54,49,0.5);">Account Verification</p>
              <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#003631;line-height:1.3;">Your verification code</h1>
              <p style="margin:0 0 24px;font-size:14px;color:#45524f;line-height:1.6;">
                Enter this 6-digit verification code to confirm your credentials and complete your sign in. This code expires in 10 minutes.
              </p>
              <div style="background:#f5f2ec;border:1px solid rgba(0,54,49,0.12);padding:18px 24px;text-align:center;margin-bottom:24px;">
                <span style="font-family:monospace;font-size:32px;font-weight:700;letter-spacing:0.35em;color:#003631;display:inline-block;margin-left:0.35em;">${code}</span>
              </div>
              <p style="margin:0;font-size:12px;color:rgba(0,54,49,0.45);line-height:1.5;">
                If you did not attempt to sign in to Zeno, someone may have entered your email address by mistake. Your account remains protected.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding-top:24px;text-align:center;">
              <p style="margin:0;font-family:monospace;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(0,54,49,0.35);">
                Simulated production engineering.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  try {
    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to,
      subject: `Your Zeno Verification Code: ${code}`,
      html,
      attachments: getLogoAttachment(),
    });
    if (error) {
      console.error("[auth-email] Resend delivery failed:", error.message || error.name);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[auth-email] Resend network error occurred.");
    return false;
  }
}

export async function sendPasswordResetEmail(
  to: string,
  resetUrl: string,
  code: string
): Promise<boolean> {
  if (!resend) {
    console.error("[auth-email] Email service is not configured.");
    return false;
  }

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset your Zeno password</title>
</head>
<body style="margin:0;padding:0;background:#f5f2ec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f2ec;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
          <tr>
            <td style="padding-bottom:28px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;width:28px;">
                    <img src="cid:zeno-logo" width="28" height="28" style="display:block;width:28px;height:28px;border-radius:4px;border:0;" alt="Zeno" />
                  </td>
                  <td style="padding-left:10px;vertical-align:middle;">
                    <span style="font-family:monospace;font-size:12px;font-weight:700;letter-spacing:0.25em;text-transform:uppercase;color:#003631;">Zeno</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#ffffff;border:1px solid rgba(0,54,49,0.12);padding:36px 36px 32px;">
              <div style="width:28px;height:2px;background:#156874;margin-bottom:24px;"></div>
              <p style="margin:0 0 6px;font-family:monospace;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(0,54,49,0.5);">Password Recovery</p>
              <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#003631;line-height:1.3;">Reset your password</h1>
              <p style="margin:0 0 24px;font-size:14px;color:#45524f;line-height:1.6;">
                We received a request to reset the password for your Zeno account. Enter the 6-digit recovery code on the login page or click below. This code expires in 1 hour.
              </p>
              <div style="background:#f5f2ec;border:1px solid rgba(0,54,49,0.12);padding:14px 18px;margin-bottom:20px;text-align:center;">
                <p style="margin:0 0 4px;font-size:10px;color:rgba(0,54,49,0.5);font-family:monospace;text-transform:uppercase;letter-spacing:0.2em;">Recovery Code</p>
                <p style="margin:0;font-family:monospace;font-size:24px;font-weight:700;color:#003631;letter-spacing:0.25em;">${code}</p>
              </div>
              <div style="text-align:center;margin:24px 0;">
                <a href="${resetUrl}" style="display:inline-block;background:#003631;color:#f5f2ec;padding:12px 26px;font-family:monospace;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;">
                  Reset Password Directly
                </a>
              </div>
              <p style="margin:0;font-size:12px;color:rgba(0,54,49,0.45);line-height:1.5;">
                If you did not request a password reset, please disregard this email. Your password will remain unchanged.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding-top:24px;text-align:center;">
              <p style="margin:0;font-family:monospace;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(0,54,49,0.35);">
                Simulated production engineering.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  try {
    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to,
      subject: `Reset your Zeno password: ${code}`,
      html,
      attachments: getLogoAttachment(),
    });
    if (error) {
      console.error("[auth-email] Resend delivery failed:", error.message || error.name);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[auth-email] Resend network error occurred.");
    return false;
  }
}
