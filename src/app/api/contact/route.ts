import { NextResponse } from "next/server";

const ADMIN_API_URL =
  process.env.PORTFOLIO_ADMIN_URL || "https://portafolio-admin-mu.vercel.app";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const projectType =
      typeof body?.projectType === "string" ? body.projectType.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";
    const website =
      typeof body?.website === "string" ? body.website.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Completa tu nombre, correo y mensaje." },
        { status: 400 }
      );
    }

    const upstream = await fetch(`${ADMIN_API_URL}/api/public/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, projectType, message, website }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    const data = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      return NextResponse.json(
        { error: data?.error || "No se pudo enviar el mensaje. Intenta nuevamente." },
        { status: upstream.status }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id }, { status: 201 });
  } catch (err) {
    console.error("Error forwarding contact message:", err);
    return NextResponse.json(
      { error: "Ocurrió un error al enviar tu mensaje. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
