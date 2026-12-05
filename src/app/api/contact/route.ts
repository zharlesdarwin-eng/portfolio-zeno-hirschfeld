/**
 * @file route.ts
 * @description API Route handler voor het verwerken en verzenden van contactberichten.
 * 
 * @layer Backend / API Route
 * @architecture Next.js Route Handler (POST).
 * 
 * @email_integration
 *  - Ondersteunt directe e-mailverzending via de Resend API (https://resend.com) naar `z.g.s.hirschfeld@outlook.com`.
 *  - Geen extra npm-afhankelijkheden nodig (gebruikt native fetch).
 *  - Zodra `RESEND_API_KEY` in Vercel Environment Variables staat, worden e-mails direct bezorgd.
 *  - Indien de key ontbreekt (bijv. in lokale ontwikkelmodus), wordt het bericht netjes gelogd
 *    en geeft de API een succesvolle simulatie-bevestiging terug zonder de bezoeker te blokkeren.
 */

import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minuten
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipRequests.size > 1000) {
    for (const [key, val] of ipRequests.entries()) {
      if (now > val.resetAt) ipRequests.delete(key);
    }
  }
  const entry = ipRequests.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "unknown";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Je hebt te veel berichten verstuurd. Probeer het over enkele minuten opnieuw." },
        { status: 429 }
      );
    }

    const rawBody: unknown = await request.json();
    if (!isPlainObject(rawBody)) {
      return NextResponse.json(
        { error: "Ongeldig verzoekformaat." },
        { status: 400 }
      );
    }
    const { name, email, subject, message } = rawBody;

    // 1. Server-side validatie & lengtechecks
    if (!name || typeof name !== "string" || !name.trim() || name.trim().length > 100) {
      return NextResponse.json(
        { error: "Vul een geldige naam in (maximaal 100 tekens)." },
        { status: 400 }
      );
    }

    if (
      !email ||
      typeof email !== "string" ||
      email.trim().length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { error: "Vul een geldig e-mailadres in." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim() || message.trim().length > 5000) {
      return NextResponse.json(
        { error: "Bericht mag niet leeg zijn (maximaal 5000 tekens)." },
        { status: 400 }
      );
    }

    const cleanName = name.trim().replace(/[\r\n]+/g, " ");
    const cleanEmail = email.trim();
    const cleanSubject =
      typeof subject === "string" && subject.trim()
        ? subject.trim().replace(/[\r\n]+/g, " ").slice(0, 150)
        : "Nieuw contactbericht via Portfolio";
    const cleanMessage = message.trim();

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage);

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECEIVER_EMAIL || "z.g.s.hirschfeld@outlook.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    // 2. E-mail dispatch via Resend API indien API-sleutel aanwezig is
    if (apiKey) {
      const emailHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; rounded-xl;">
          <h2 style="color: #287094; margin-top: 0;">Nieuw bericht via Portfolio Zeno Hirschfeld</h2>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="margin: 8px 0;"><strong>Afzender:</strong> ${safeName}</p>
          <p style="margin: 8px 0;"><strong>E-mailadres:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p style="margin: 8px 0;"><strong>Onderwerp:</strong> ${safeSubject}</p>
          <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-left: 4px solid #287094; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap; font-size: 15px; line-height: 1.6;">${safeMessage}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0 16px 0;" />
          <p style="font-size: 12px; color: #94a3b8; margin: 0;">Verzonden vanaf portfolio-zeno-hirschfeld.vercel.app</p>
        </div>
      `;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: cleanEmail,
          subject: `[Portfolio Contact] ${cleanSubject} - ${cleanName}`,
          html: emailHtml,
        }),
      });

      if (!resendRes.ok) {
        const errorData = await resendRes.json().catch(() => ({}));
        console.error("Resend API fout:", errorData);
        return NextResponse.json(
          { error: "Het verzenden van de e-mail is mislukt. Probeer het later opnieuw." },
          { status: 502 }
        );
      }
    } else {
      // In ontwikkelmodus / vóór configuratie van API sleutel
      console.log("=== [DEMO CONTACTFORMULIER SUBMISSION] ===");
      console.log(`Van: ${cleanName} (${cleanEmail})`);
      console.log(`Onderwerp: ${cleanSubject}`);
      console.log(`Bericht: ${cleanMessage}`);
      console.log("Tip: Voeg RESEND_API_KEY toe aan je Vercel environment variables om live e-mails te ontvangen.");
      console.log("==========================================");
    }

    return NextResponse.json({
      success: true,
      message: "Je bericht is succesvol verzonden. Ik neem zo snel mogelijk contact met je op!",
    });
  } catch (error) {
    console.error("Contact API serverfout:", error);
    return NextResponse.json(
      { error: "Er is een interne fout opgetreden bij het verwerken van je bericht. Probeer het later opnieuw." },
      { status: 500 }
    );
  }
}
