import "server-only";

const to = process.env.NOTIFY_EMAIL_TO || "genzbrookai@gmail.com";
// Resend's test sender delivers only to the account owner's address. Use a verified domain later.
const from = process.env.NOTIFY_EMAIL_FROM || "onboarding@resend.dev";

export const isEmailConfigured = Boolean(process.env.RESEND_API_KEY);

/** Plain-text notification through the Resend HTTP API. Returns false on failure. */
export async function sendNotification(subject: string, lines: Record<string, string>, replyTo: string) {
  if (!isEmailConfigured) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject: subject.replace(/[\r\n]+/g, " ").slice(0, 150),
        text: Object.entries(lines)
          .filter(([, v]) => v)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Email notification failed with status", res.status);
    return res.ok;
  } catch (error) {
    console.error("Email notification failed:", error instanceof Error ? error.message : error);
    return false;
  }
}
