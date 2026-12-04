"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SemssyButton } from "@/components/SemssyPrimitives";

export function Contact() {
  const { contact } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });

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
      className="relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-0">
          {/* Left Heading Column */}
          <Reveal className="lg:col-span-6 lg:border-r lg:border-[#FFF9F2]/[0.1] lg:pr-16">
            <h2 className="text-[46px] leading-[1.08] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[62px] lg:text-[72px]">
              <span className="block">{contact.headingLine1}</span>
              <span className="block">{contact.headingLine2}</span>
              <span className="block font-serif font-normal italic tracking-[-0.015em] text-[#FFF9F2]/92">
                {contact.headingItalic}
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-[1.65] text-[#FFF9F2]/60 sm:text-[17px]">
              {contact.subcopy}
            </p>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={100} className="lg:col-span-6 lg:pl-16">
            {submitted ? (
              <div className="border border-[#FFF9F2]/12 bg-[#FFF9F2]/[0.03] p-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF9F2] text-[#15141A]">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-3xl italic text-[#FFF9F2]">
                  ¡Mensaje enviado!
                </h3>
                <p className="mt-2 text-sm text-[#FFF9F2]/65">
                  Gracias por escribirme. Te responderé pronto para conversar
                  sobre tu proyecto.
                </p>
                <div className="mt-7">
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
                <input
                  type="text"
                  required
                  aria-label="Nombre"
                  placeholder="Nombre"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="h-[58px] w-full rounded-[2px] border border-[#FFF9F2]/[0.1] bg-[#FFF9F2]/[0.04] px-5 text-[15px] text-[#FFF9F2] placeholder:text-[#FFF9F2]/45 focus:border-[#FFF9F2]/40 focus:outline-none"
                />

                <input
                  type="email"
                  required
                  aria-label="Correo electrónico"
                  placeholder="Correo electrónico"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="h-[58px] w-full rounded-[2px] border border-[#FFF9F2]/[0.1] bg-[#FFF9F2]/[0.04] px-5 text-[15px] text-[#FFF9F2] placeholder:text-[#FFF9F2]/45 focus:border-[#FFF9F2]/40 focus:outline-none"
                />

                <select
                  aria-label="Tipo de proyecto"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      projectType: e.target.value,
                    }))
                  }
                  className="h-[58px] w-full rounded-[2px] border border-[#FFF9F2]/[0.1] bg-[#1b1a23] px-5 text-[15px] text-[#FFF9F2]/85 focus:border-[#FFF9F2]/40 focus:outline-none"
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
                  aria-label="Mensaje"
                  placeholder="Cuéntame sobre tu proyecto, tu marca o lo que necesitas..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full resize-none rounded-[2px] border border-[#FFF9F2]/[0.1] bg-[#FFF9F2]/[0.04] p-5 text-[15px] text-[#FFF9F2] placeholder:text-[#FFF9F2]/45 focus:border-[#FFF9F2]/40 focus:outline-none"
                />

                <div className="pt-2">
                  <SemssyButton
                    type="submit"
                    label="Enviar mensaje"
                    variant="primary"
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
