import { NextResponse } from "next/server";
import { getResendClient } from "@/lib/resend";
import { renderContactEmail } from "@/lib/contact-mail";
import { isLockedOut, recordFailedAttempt } from "@/lib/rate-limit";
import { CONTACT_EMAIL } from "@/lib/constants";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 100;
const PHONE_MAX = 30;
const MESSAGE_MAX = 5000;

async function getClientKey(request: Request): Promise<string> {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  return `contact:${ip}`;
}

export async function POST(request: Request) {
  const clientKey = await getClientKey(request);

  const lockedForSeconds = isLockedOut(clientKey);
  if (lockedForSeconds) {
    const minutes = Math.ceil(lockedForSeconds / 60);
    return NextResponse.json(
      { ok: false, error: `Trop de demandes envoyées. Réessayez dans ${minutes} minute${minutes > 1 ? "s" : ""}.` },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;

  // Honeypot: real visitors never fill this hidden field. Bots that do get
  // a fake success so they don't learn the field is a trap.
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > NAME_MAX) {
    return NextResponse.json({ ok: false, error: "Merci d'indiquer votre nom." }, { status: 400 });
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
  }
  if (phone && phone.length > PHONE_MAX) {
    return NextResponse.json({ ok: false, error: "Numéro de téléphone invalide." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Votre message est trop court — dites-nous en un peu plus." },
      { status: 400 },
    );
  }
  if (message.length > MESSAGE_MAX) {
    return NextResponse.json({ ok: false, error: "Votre message est trop long." }, { status: 400 });
  }

  recordFailedAttempt(clientKey);

  const resend = getResendClient();
  if (!resend) {
    console.error("Contact form: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { ok: false, error: "Le service d'envoi n'est pas disponible pour le moment." },
      { status: 503 },
    );
  }

  const { html, text } = renderContactEmail({ name, email, phone: phone || undefined, message });

  try {
    const result = await resend.emails.send({
      from: "AK Agency <onboarding@resend.dev>",
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `Nouveau contact — ${name}`,
      html,
      text,
    });

    if (result.error) {
      console.error("Contact form: Resend error", result.error);
      return NextResponse.json(
        { ok: false, error: "L'envoi a échoué. Réessayez ou écrivez-nous directement." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("Contact form: send failed", err);
    return NextResponse.json(
      { ok: false, error: "L'envoi a échoué. Réessayez ou écrivez-nous directement." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
