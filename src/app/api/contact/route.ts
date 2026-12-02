import { contactSchema, type ContactData, type ContactResponse } from "@/lib/contact-schema";

/**
 * Contact form endpoint.
 *
 * Delivery is configured with environment variables (see .env.example):
 *   CONTACT_WEBHOOK_URL   POST the enquiry as JSON (Zapier, Make, Slack, a CRM…)
 *   RESEND_API_KEY        send it by email through Resend, together with
 *   CONTACT_TO_EMAIL      the inbox that receives enquiries, and optionally
 *   CONTACT_FROM_EMAIL    a verified sender, e.g. "BeLit Website <web@yourdomain.com>"
 *
 * With nothing configured the endpoint answers 503 `not_configured` and the
 * form tells the visitor their message was NOT sent — no fake success.
 */

const json = (body: ContactResponse, status: number) => Response.json(body, { status });

// Best-effort in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function formatText(d: ContactData) {
  return [
    `New enquiry from the BeLit Entertainment website`,
    ``,
    `Inquiry type: ${d.inquiryType}`,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "—"}`,
    `Company / Brand: ${d.company || "—"}`,
    ``,
    d.message,
  ].join("\n");
}

async function deliverWebhook(url: string, d: ContactData) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "belit-website",
      submittedAt: new Date().toISOString(),
      inquiryType: d.inquiryType,
      name: d.name,
      email: d.email,
      phone: d.phone || null,
      company: d.company || null,
      message: d.message,
      text: formatText(d),
    }),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

async function deliverEmail(key: string, to: string, d: ContactData) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "BeLit Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: d.email,
      subject: `${d.inquiryType}: ${d.name}${d.company ? ` (${d.company})` : ""}`,
      text: formatText(d),
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: "invalid" }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    // A filled honeypot means a bot; answer like a success so it moves on.
    if (fields.website && Object.keys(fields).length === 1) return json({ ok: true }, 200);
    return json({ ok: false, code: "invalid", fields }, 422);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return json({ ok: false, code: "rate_limited" }, 429);

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  const deliveries: Promise<void>[] = [];
  if (webhook) deliveries.push(deliverWebhook(webhook, parsed.data));
  if (resendKey && to) deliveries.push(deliverEmail(resendKey, to, parsed.data));

  if (deliveries.length === 0) return json({ ok: false, code: "not_configured" }, 503);

  const results = await Promise.allSettled(deliveries);
  const failed = results.filter((r) => r.status === "rejected");
  if (failed.length > 0) {
    console.error("[contact] delivery failed", failed.map((f) => (f as PromiseRejectedResult).reason));
    // Success only if at least one channel actually received the enquiry.
    if (failed.length === results.length) return json({ ok: false, code: "delivery_failed" }, 502);
  }

  return json({ ok: true }, 200);
}
