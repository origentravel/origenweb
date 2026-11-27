import { NextResponse } from "next/server";

interface ContactBody {
  name?: string;
  email?: string;
  phone?: string;
  travelType?: string;
  travelDate?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || "origentravelcolombia@gmail.com";

    if (!resendKey) {
      return NextResponse.json({ ok: true, mode: "whatsapp-fallback" });
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Origen Travel Web <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `Nueva solicitud web: ${name} (${body.travelType || "Viaje"})`,
        text: [
          `Nombre: ${name}`,
          `Correo: ${email}`,
          `Teléfono / WhatsApp: ${body.phone || "No indicado"}`,
          `Tipo de viaje: ${body.travelType || "No indicado"}`,
          `Fecha tentativa: ${body.travelDate || "No indicada"}`,
          "",
          "Mensaje:",
          message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        { error: "Failed to deliver email" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "resend" });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
