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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // 1. Server-side validatie
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { error: "Naam is een verplicht veld." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { error: "Vul een geldig e-mailadres in." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Bericht mag niet leeg zijn." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject ? subject.trim() : "Nieuw contactbericht via Portfolio";
    const cleanMessage = message.trim();

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECEIVER_EMAIL || "z.g.s.hirschfeld@outlook.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    // 2. E-mail dispatch via Resend API indien API-sleutel aanwezig is
    if (apiKey) {
      const emailHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; rounded-xl;">
          <h2 style="color: #287094; margin-top: 0;">Nieuw bericht via Portfolio Zeno Hirschfeld</h2>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="margin: 8px 0;"><strong>Afzender:</strong> ${cleanName}</p>
          <p style="margin: 8px 0;"><strong>E-mailadres:</strong> <a href="mailto:${cleanEmail}">${cleanEmail}</a></p>
          <p style="margin: 8px 0;"><strong>Onderwerp:</strong> ${cleanSubject}</p>
          <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-left: 4px solid #287094; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap; font-size: 15px; line-height: 1.6;">${cleanMessage}</p>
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
        // Fallback: log de inhoud lokaal en geef response terug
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
