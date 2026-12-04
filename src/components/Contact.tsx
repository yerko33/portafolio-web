"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section
      id="contacto"
      className="relative border-t border-white/[0.06] py-24"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            04 · Contacto
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Construyamos algo juntos
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left info */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-base leading-relaxed text-zinc-400">
                ¿Quieres potenciar la presencia digital de tu marca o necesitas
                un sitio web o sistema a medida? Escríbeme directamente o usa el
                formulario y conversemos sobre tu proyecto.
              </p>

              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5">
                <p className="font-mono text-xs text-zinc-500">
                  Correo directo
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="truncate text-base font-medium text-zinc-100 transition-colors hover:text-sky-400"
                  >
                    {personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ¡Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/40 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/40 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/40 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-zinc-100">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    Gracias por escribirme. Te responderé lo antes posible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/5"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-xs font-medium text-zinc-400"
                      >
                        Nombre
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Tu nombre"
                        className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-medium text-zinc-400"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="tu@correo.com"
                        className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs font-medium text-zinc-400"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Cuéntame sobre tu proyecto, plazos o idea..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-400 sm:w-auto"
                  >
                    Enviar mensaje
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
