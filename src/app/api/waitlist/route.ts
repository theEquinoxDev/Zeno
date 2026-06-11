import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getWaitlistCounts, joinWaitlist } from "@/lib/waitlist";
import { joinWaitlistSchema } from "@/lib/validation/waitlist";

const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail =
  process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const resend = resendApiKey ? new Resend(resendApiKey) : null;

async function sendWaitlistConfirmationEmail(to: string, position: number) {
  if (!resend) return;

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>You're on the Zeno waitlist</title>
</head>
<body style="margin:0;padding:0;background:#f5f2ec;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f2ec;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

          <tr>
            <td style="padding-bottom:28px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="https://tryzeno.tech/logo.png" alt="Zeno" width="32" height="32" style="display:block;border:0;outline:none;" />
                  </td>
                  <td style="padding-left:10px;vertical-align:middle;">
                    <span style="font-family:monospace;font-size:11px;font-weight:700;letter-spacing:0.25em;text-transform:uppercase;color:#003631;">Zeno</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background:#ffffff;border:1px solid rgba(0,54,49,0.12);padding:36px 36px 32px;">

              <div style="width:28px;height:2px;background:#156874;margin-bottom:24px;"></div>

              <p style="margin:0 0 6px;font-family:monospace;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(0,54,49,0.5);">Position #${position}</p>

              <h1 style="margin:0 0 20px;font-size:22px;font-weight:700;color:#003631;line-height:1.3;">You're on the waitlist.</h1>

              <p style="margin:0 0 14px;font-size:15px;color:#45524f;line-height:1.7;">
                Thanks for signing up. Zeno is a place to practice navigating real, messy codebases before you're expected to do it at work.
              </p>

              <p style="margin:0 0 28px;font-size:15px;color:#45524f;line-height:1.7;">
                I'll email you directly when your spot opens up. No newsletters, no drip campaigns.
              </p>

              <div style="height:1px;background:rgba(0,54,49,0.08);margin-bottom:24px;"></div>

              <p style="margin:0 0 12px;font-family:monospace;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(0,54,49,0.5);">What to expect</p>

              <table cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="padding:8px 0;border-bottom:1px solid rgba(0,54,49,0.07);">
                    <span style="font-size:13px;color:#55635f;">Real codebases, not toy projects</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;border-bottom:1px solid rgba(0,54,49,0.07);">
                    <span style="font-size:13px;color:#55635f;">Real bugs to trace and fix</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;">
                    <span style="font-size:13px;color:#55635f;">Feedback on how you approached the work</span>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td style="padding-top:20px;">
              <p style="margin:0 0 6px;font-size:12px;color:rgba(0,54,49,0.4);line-height:1.6;">
                You're receiving this because you signed up at <a href="https://tryzeno.tech" style="color:rgba(0,54,49,0.5);text-decoration:none;">tryzeno.tech</a>. If this wasn't you, you can safely ignore this email.
              </p>
              <p style="margin:0;font-size:11px;color:rgba(0,54,49,0.3);line-height:1.6;">
                Zeno &bull; India &bull; hello@tryzeno.tech
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  const text = `You're on the Zeno waitlist — position #${position}.

Thanks for signing up. Zeno is a place to practice navigating real, messy codebases before you're expected to do it at work.

I'll email you directly when your spot opens up. No newsletters, no drip campaigns.

What to expect:
- Real codebases, not toy projects
- Real bugs to trace and fix
- Feedback on how you approached the work

---
You're receiving this because you signed up at tryzeno.tech. If this wasn't you, ignore this email.
Zeno | India | hello@tryzeno.tech`;

  await resend.emails.send({
    from: resendFromEmail,
    replyTo: "hello@tryzeno.tech",
    to,
    subject: `Waitlist confirmed — Zeno (#${position})`,
    html,
    text,
  });
}



export async function GET() {
  try {
    const counts = await getWaitlistCounts();
    return NextResponse.json(
      {
        ok: true,
        totalPeople: counts.total,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to fetch waitlist counts", error);
    return NextResponse.json(
      { ok: false, error: "Failed to fetch waitlist count" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = joinWaitlistSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const message =
        fieldErrors.email?.[0] ||
        fieldErrors.referrer?.[0] ||
        "Please check your submission and try again.";

      return NextResponse.json(
        { ok: false, error: message, fieldErrors },
        { status: 400 },
      );
    }

    const result = await joinWaitlist(parsed.data);

    if (result.created) {
      await sendWaitlistConfirmationEmail(
        result.entry.email,
        result.entry.position,
      ).catch((error) => {
        console.error("Failed to send waitlist confirmation email", error);
      });
    }

    return NextResponse.json(
      {
        ok: true,
        created: result.created,
        entry: result.entry,
        totalPeople: result.counts.total,
      },
      { status: result.created ? 201 : 200 },
    );
  } catch (error) {
    console.error("Failed to join waitlist", error);
    return NextResponse.json(
      { ok: false, error: "Failed to join waitlist" },
      { status: 500 },
    );
  }
}
