import { profile } from "@/data/portfolio"

/**
 * Otto's "email Harsh" action. The visitor confirms (Yes), fills in their email and message,
 * and this sends it to Harsh through Resend with reply-to set to the visitor.
 *
 * Env: RESEND_API_KEY (required), CONTACT_TO (defaults to profile.email),
 * CONTACT_FROM (defaults to Resend's test sender, which can only deliver to the Resend account's own address).
 */

const FROM = process.env.CONTACT_FROM || "Otto from harshshahu.online <onboarding@resend.dev>"
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i

/* In-memory per-instance limit: a few messages per visitor per hour. */
const WINDOW_MS = 60 * 60 * 1000
const LIMIT = 3
const hits = new Map<string, number[]>()
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= LIMIT) return true
  recent.push(now)
  hits.set(ip, recent)
  return false
}

const oneLine = (s: string, max: number) => s.replace(/[\r\n\t]+/g, " ").trim().slice(0, max)
const str = (v: unknown) => (typeof v === "string" ? v : "")

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return Response.json({ error: `Email isn't set up yet. Write to Harsh at ${profile.email}.` }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: "Something went wrong. Try again." }, { status: 400 })
  }

  // Honeypot: real visitors never see this field. Pretend it worked so bots don't retry.
  if (str(body.website)) return Response.json({ ok: true })

  const name = oneLine(str(body.name), 80)
  const email = oneLine(str(body.email), 120)
  const message = str(body.message).trim().slice(0, 2000)
  const asked = Array.isArray(body.asked)
    ? body.asked.map((q) => oneLine(str(q), 300)).filter(Boolean).slice(-6)
    : []

  if (!EMAIL.test(email)) return Response.json({ error: "That email doesn't look right." }, { status: 400 })
  if (message.length < 5) return Response.json({ error: "Add a short message for Harsh." }, { status: 400 })

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (rateLimited(ip)) {
    return Response.json({ error: `That's a few messages already. Email Harsh at ${profile.email}.` }, { status: 429 })
  }

  const who = name || email
  const text = [
    `${who} sent you a message through Otto on harshshahu.online.`,
    "",
    `Name: ${name || "(not given)"}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
    ...(asked.length ? ["", "What they asked Otto first:", ...asked.map((q) => `- ${q}`)] : []),
    "",
    "Hit reply to answer them directly.",
  ].join("\n")

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [process.env.CONTACT_TO || profile.email],
        reply_to: [email],
        subject: `Portfolio: message from ${who}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      console.error("[contact] resend failed", res.status, (await res.text()).slice(0, 300))
      throw new Error("send failed")
    }
  } catch (err) {
    console.error("[contact]", (err as Error).message)
    return Response.json({ error: `Couldn't send just now. Email Harsh at ${profile.email}.` }, { status: 502 })
  }

  return Response.json({ ok: true })
}
