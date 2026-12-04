"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Github, MapPin, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Eyebrow, Reveal } from "@/components/UiPrimitives";

export function Contact() {
  const { personal, contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", projectType: "", message: "" });
  }

  return (
    <section
      id="contacto"
      className="bg-contact-geo relative overflow-hidden py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5">
            <Eyebrow label={contact.eyebrow} />
            <h2 className="mt-5 font-serif text-4xl leading-[1.16] font-normal text-white sm:text-5xl lg:text-[54px]">
              {contact.headingPrefix}{" "}
              <span className="text-[#c6ff2e]">{contact.headingHighlight}</span>{" "}
              {contact.headingSuffix}
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
              {contact.subtitle}
            </p>

            {/* 3 Contact Info Rows with Lime Rounded-Square Icon Boxes */}
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c6ff2e] text-black">
                  <Send className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-zinc-400">Correo electrónico</p>
                  <div className="mt-0.5 flex items-center gap-3">
                    <a
                      href={`mailto:${personal.email}`}
                      className="truncate text-base font-semibold text-white transition-colors hover:text-[#c6ff2e]"
                    >
                      {personal.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-[#c6ff2e] hover:text-[#c6ff2e]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#c6ff2e]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c6ff2e] text-black">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Ubicación</p>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    {personal.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c6ff2e] text-black">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">GitHub</p>
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 block text-base font-semibold text-white transition-colors hover:text-[#c6ff2e]"
                  >
                    github.com/yerko33
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card with Left Lime Edge Glow */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="brushed-card lime-left-glow rounded-3xl p-7 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c6ff2e] text-black">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    Gracias por escribirme. Te responderé muy pronto para
                    conversar sobre tu proyecto.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 rounded-full border border-white/20 px-6 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#c6ff2e] hover:text-[#c6ff2e]"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    {contact.formTitle}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {contact.formSubtitle}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        aria-label="Nombre completo"
                        placeholder="Nombre completo"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#1a1a1a]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#c6ff2e] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        aria-label="Correo electrónico"
                        placeholder="Correo electrónico"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#1a1a1a]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#c6ff2e] focus:outline-none"
                      />
                    </div>

                    <select
                      aria-label="Tipo de proyecto"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectType: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#1a1a1a]/90 px-4 py-3.5 text-sm text-zinc-200 focus:border-[#c6ff2e] focus:outline-none"
                    >
                      <option value="">Selecciona el tipo de proyecto...</option>
                      {contact.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    <textarea
                      rows={5}
                      required
                      aria-label="Mensaje"
                      placeholder="Cuéntame sobre tu proyecto, tu marca o lo que necesitas..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#1a1a1a]/90 px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#c6ff2e] focus:outline-none"
                    />

                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center rounded-full bg-[#c6ff2e] px-8 font-display text-xs font-bold uppercase tracking-[0.08em] text-black transition-all hover:bg-[#d8ff63]"
                    >
                      ENVIAR MENSAJE
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
