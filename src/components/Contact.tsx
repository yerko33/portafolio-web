"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  BracketEyebrow,
  Reveal,
  SemssyButton,
} from "@/components/SemssyPrimitives";

export function Contact() {
  const { contact } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
    website: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }

    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          data?.error || "No se pudo enviar el mensaje. Intenta nuevamente."
        );
        return;
      }

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        projectType: "",
        message: "",
        website: "",
      });
    } catch {
      setError("Error de conexión al enviar tu mensaje. Intenta nuevamente.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contacto"
      className="brand-section-glow relative border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left Heading Column */}
          <Reveal className="lg:col-span-6 lg:border-r lg:border-[#B98AC4]/[0.15] lg:pr-14">
            <BracketEyebrow label="CONTACTO" />
            <h2 className="mt-4 text-[36px] leading-[1.1] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[44px] lg:text-[48px]">
              <span className="block">
                {contact.headingLine1} {contact.headingLine2}
              </span>
              <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                {contact.headingItalic}
              </span>
            </h2>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.68] text-[#F1E8F4]/70 sm:text-base">
              {contact.subcopy}
            </p>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={70} className="lg:col-span-6 lg:pl-14">
            {submitted ? (
              <div className="rounded-[12px] border border-[#B98AC4]/25 bg-[#1D1423]/80 p-9 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#601E6E] text-[#FAF8FB]">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-2xl italic text-[#FAF8FB]">
                  ¡Mensaje enviado!
                </h3>
                <p className="mt-2 text-sm text-[#F1E8F4]/70">
                  Gracias por escribirme. Te responderé pronto para conversar
                  sobre tu proyecto.
                </p>
                <div className="mt-6">
                  <SemssyButton
                    type="button"
                    label="Enviar otro mensaje"
                    variant="secondary"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hidden honeypot for spam bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                <input
                  type="text"
                  required
                  disabled={sending}
                  aria-label="Nombre"
                  placeholder="Nombre"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="h-[52px] w-full rounded-[4px] border border-[#B98AC4]/[0.18] bg-[#1D1423]/80 px-4 text-[15px] text-[#FAF8FB] placeholder:text-[#F1E8F4]/40 transition-[border-color,background-color] duration-200 focus:border-[#B98AC4] focus:bg-[#211A24] focus:outline-none disabled:opacity-60"
                />

                <input
                  type="email"
                  required
                  disabled={sending}
                  aria-label="Correo electrónico"
                  placeholder="Correo electrónico"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="h-[52px] w-full rounded-[4px] border border-[#B98AC4]/[0.18] bg-[#1D1423]/80 px-4 text-[15px] text-[#FAF8FB] placeholder:text-[#F1E8F4]/40 transition-[border-color,background-color] duration-200 focus:border-[#B98AC4] focus:bg-[#211A24] focus:outline-none disabled:opacity-60"
                />

                <select
                  disabled={sending}
                  aria-label="Tipo de proyecto"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      projectType: e.target.value,
                    }))
                  }
                  className="h-[52px] w-full rounded-[4px] border border-[#B98AC4]/[0.18] bg-[#1D1423] px-4 text-[15px] text-[#F1E8F4]/85 transition-[border-color] duration-200 focus:border-[#B98AC4] focus:outline-none disabled:opacity-60"
                >
                  <option value="">Tipo de proyecto</option>
                  {contact.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <textarea
                  rows={4}
                  required
                  disabled={sending}
                  aria-label="Mensaje"
                  placeholder="Cuéntame sobre tu proyecto, tu marca o lo que necesitas..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full resize-none rounded-[4px] border border-[#B98AC4]/[0.18] bg-[#1D1423]/80 p-4 text-[15px] text-[#FAF8FB] placeholder:text-[#F1E8F4]/40 transition-[border-color,background-color] duration-200 focus:border-[#B98AC4] focus:bg-[#211A24] focus:outline-none disabled:opacity-60"
                />

                {error && (
                  <p className="rounded-[4px] border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <SemssyButton
                    type="submit"
                    label={sending ? "Enviando..." : "Enviar mensaje"}
                    variant="primary"
                    className={sending ? "pointer-events-none opacity-70" : ""}
                  />
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
