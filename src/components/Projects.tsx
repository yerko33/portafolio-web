import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { BracketEyebrow, Reveal } from "@/components/SemssyPrimitives";

const collageBackgrounds: Record<string, string> = {
  "pulso-inversor": "#381343",
  "regala-cl": "#601E6E",
  "calculador-viajes-chile": "#211A24",
};

const defaultCoverImages: Record<string, string> = {
  "vercel:prj_zsKUB3zE7YMsMvyEtTJNqluyArv5": "/projects/elite-medical-care.jpg",
  "vercel:prj_aykbhSoksKPRwGd3V4pLJsJla268": "/projects/elite-danza-academy.jpg",
  "vercel:prj_zHvKu1VVnvixd2zflUXAZH4KGMKC": "/projects/hotel-nativa.jpg",
  "vercel:prj_Sjb6jureniHzLca8veIcrfzQO7SJ": "/projects/elite-medical-care-admin.jpg",
  "vercel:prj_lGKW7U1H40JkhpnReqWoqSEaK7Cv": "/projects/prototipo-hoteles-admin.jpg",
  "vercel:prj_APijv59sF8Gyn65Ku4RjgCWZBwYW": "/projects/restaurante-luxe.jpg",
  "vercel:prj_gOocVmw9AkwlrRz6iclrVynf6r4K": "/projects/restaurante-luxe-admin.jpg",
};

const defaultProjectDetails: Record<
  string,
  Pick<
    ProjectItem,
    | "badges"
    | "previewEyebrow"
    | "previewTitle"
    | "description"
    | "previewHighlights"
  >
> = {
  "vercel:prj_zsKUB3zE7YMsMvyEtTJNqluyArv5": {
    badges: ["SITIO WEB DEMO", "SALUD & CLÍNICA"],
    previewEyebrow: "Clínica · Reserva Online",
    previewTitle: "Atención médica integral y agendamiento de citas en línea",
    description:
      "Sitio web clínico diseñado para centros médicos, con reserva de citas en 2 minutos, catálogo de más de 8 especialidades, perfil del equipo médico y valoraciones de pacientes.",
    previewHighlights: [
      "Reserva Online 2 min",
      "8+ Especialidades",
      "Equipo & Reseñas 4.9★",
    ],
  },
  "vercel:prj_aykbhSoksKPRwGd3V4pLJsJla268": {
    badges: ["SITIO WEB DEMO", "ACADEMIA DE BAILE"],
    previewEyebrow: "Salsa · Bachata · Castro",
    previewTitle:
      "Clases de baile, grilla semanal y reserva de clase de prueba",
    description:
      "Sitio web para academia y compañía de baile en Castro, Chiloé, con grilla interactiva de horarios por nivel y estilo, reserva de clase de prueba sin pareja y agenda de eventos.",
    previewHighlights: [
      "Grilla Horaria en Vivo",
      "Clase de Prueba",
      "Eventos & Sociales",
    ],
  },
  "vercel:prj_zHvKu1VVnvixd2zflUXAZH4KGMKC": {
    badges: ["SITIO WEB DEMO", "ECOTURISMO BOUTIQUE"],
    previewEyebrow: "Hotel Boutique · Cabañas",
    previewTitle: "Reservas directas en el bosque con asesoría inteligente",
    description:
      "Sitio web para hotel boutique y cabañas de ecoturismo, con barra de reserva directa por fechas y huéspedes, 4 categorías de alojamiento, spa, restaurante y Concierge IA.",
    previewHighlights: [
      "Motor de Reservas",
      "4 Categorías de Cabañas",
      "Concierge IA",
    ],
  },
  "vercel:prj_Sjb6jureniHzLca8veIcrfzQO7SJ": {
    badges: ["PANEL ADMIN DEMO", "GESTIÓN CLÍNICA"],
    previewEyebrow: "Intranet · Control por Rol",
    previewTitle: "Administración de citas, especialistas y servicios médicos",
    description:
      "Panel administrativo privado para clínicas con acceso protegido por rol (Administrador, Recepcionista y Profesional) para gestionar agenda médica, especialistas y configuración.",
    previewHighlights: [
      "Acceso por Roles",
      "Agenda de Citas",
      "Gestión de Especialistas",
    ],
  },
  "vercel:prj_lGKW7U1H40JkhpnReqWoqSEaK7Cv": {
    badges: ["PANEL ADMIN DEMO", "GESTIÓN HOTELERA"],
    previewEyebrow: "Back-Office · Recepción",
    previewTitle: "Control de reservas, ocupación y disponibilidad de suites",
    description:
      "Panel administrativo hotelero para perfiles Administrador y Recepcionista, enfocado en el seguimiento de ocupación, check-ins diarios, reservas activas y estado de suites.",
    previewHighlights: [
      "Perfiles Admin / Recepción",
      "Control de Ocupación",
      "Reservas en Tiempo Real",
    ],
  },
  "vercel:prj_APijv59sF8Gyn65Ku4RjgCWZBwYW": {
    badges: ["SITIO WEB DEMO", "ALTA COCINA"],
    previewEyebrow: "Gastronomía · Reservas Online",
    previewTitle: "Carta de autor, reservas de mesa y experiencia gastronómica",
    description:
      "Sitio web interactivo de alta cocina para Restaurante Luxe, con carta gastronómica de autor por categorías, sistema de reservas de mesa en salón o cava privada, ubicaciones y testimonios.",
    previewHighlights: [
      "Carta de Autor",
      "Reservas de Mesa",
      "Cava Privada & Horarios",
    ],
  },
  "vercel:prj_gOocVmw9AkwlrRz6iclrVynf6r4K": {
    badges: ["PANEL ADMIN DEMO", "GESTIÓN GASTRONÓMICA"],
    previewEyebrow: "Back-Office · Reservas",
    previewTitle: "Control de reservas, ambientes, horarios y mesas",
    description:
      "Panel administrativo para restaurantes con acceso por perfil (Administrador y Recepcionista), diseñado para visualizar reservas y gestionar ambientes, horarios y mesas.",
    previewHighlights: [
      "Perfiles Admin / Recepción",
      "Control de Reservas",
      "Ambientes, Horarios y Mesas",
    ],
  },
};

function enrichProject(project: ProjectItem): ProjectItem {
  const fallback = defaultProjectDetails[project.id];
  if (!fallback) return project;

  const isDefaultDesc =
    !project.description ||
    project.description.includes("desplegado en Vercel") ||
    project.description.includes("desplegado en Cloudflare") ||
    project.description.includes("diseñada para ofrecer una experiencia clara");

  const isDefaultHighlights =
    !project.previewHighlights?.length ||
    project.previewHighlights.includes("Vercel Production") ||
    project.previewHighlights.includes("Experiencia Responsiva");

  const isDefaultEyebrow =
    !project.previewEyebrow ||
    project.previewEyebrow.startsWith("Vercel ·") ||
    project.previewEyebrow.startsWith("Cloudflare Pages ·") ||
    project.previewEyebrow === "Plataforma Web · Producción";

  const isDefaultBadges =
    project.badges?.[0] === "VERCEL" ||
    project.badges?.[0] === "CLOUDFLARE PAGES" ||
    project.badges?.[0] === "PROYECTO WEB";

  const normalizedTitle =
    project.id === "vercel:prj_APijv59sF8Gyn65Ku4RjgCWZBwYW" &&
    project.title === "Website Restaurante"
      ? "Restaurante Luxe"
      : project.title;

  return {
    ...project,
    title: normalizedTitle,
    badges: isDefaultBadges ? fallback.badges : project.badges,
    previewEyebrow: isDefaultEyebrow
      ? fallback.previewEyebrow
      : project.previewEyebrow,
    previewTitle: isDefaultDesc ? fallback.previewTitle : project.previewTitle,
    description: isDefaultDesc ? fallback.description : project.description,
    previewHighlights: isDefaultHighlights
      ? fallback.previewHighlights
      : project.previewHighlights,
  };
}

/** Upright descriptive feature-overview card revealed on hover */
function ProjectHoverCollage({
  project,
  collageBg,
}: {
  project: ProjectItem;
  collageBg: string;
}) {
  return (
    <div
      style={{
        background: `radial-gradient(75% 60% at 50% 35%, ${collageBg} 0%, #140E18 100%)`,
      }}
      className="work-collage pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden p-4 opacity-0 transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
    >
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#B98AC4]/25 bg-[#17111F]/92 p-3.5 shadow-2xl sm:p-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 border-b border-[#B98AC4]/15 pb-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
              {project.previewEyebrow}
            </p>
            <h4 className="mt-0.5 text-[15px] leading-tight font-semibold text-[#FAF8FB]">
              {project.title}
            </h4>
          </div>
          <span className="shrink-0 rounded-full border border-[#B98AC4]/30 bg-[#601E6E]/40 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#F1E8F4]">
            {project.badges[0]}
          </span>
        </div>

        {/* Description & Highlights */}
        <div className="my-auto space-y-2 py-1.5">
          <p className="text-xs font-medium leading-snug text-[#FAF8FB]">
            {project.previewTitle}
          </p>
          <p className="text-[11px] leading-[1.45] text-[#F1E8F4]/75">
            {project.description}
          </p>

          <div className="space-y-1.5 pt-1">
            {project.previewHighlights.slice(0, 3).map((highlight) => (
              <div
                key={highlight}
                className="flex items-center gap-2 rounded-lg border border-[#B98AC4]/15 bg-[#211A28]/90 px-2.5 py-1.5 text-[11px] font-medium text-[#F1E8F4]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B98AC4]" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-[#B98AC4]/15 pt-2.5">
          <span className="inline-flex min-w-0 items-center gap-1 truncate text-[10px] text-[#F1E8F4]/55">
            <Globe className="h-3 w-3 shrink-0 text-[#B98AC4]/70" />
            <span className="truncate">{project.domain}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#601E6E] px-2.5 py-1 text-[10px] font-semibold text-[#FAF8FB]">
            Abrir sitio <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}

function safeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Invalid URL
  }
  return "#";
}

function safeCoverImage(src: string): string {
  const trimmed = src.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Invalid URL
  }
  return "";
}

function ProjectCardGrid({ items }: { items: ProjectItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((rawProject: ProjectItem, idx: number) => {
        const project = enrichProject(rawProject);
        const collageBg = collageBackgrounds[project.id] ?? "#381343";
        const href = safeExternalUrl(project.demoUrl);
        const coverSrc = safeCoverImage(
          project.coverImage || defaultCoverImages[project.id] || ""
        );

        return (
          <Reveal key={project.id} delay={idx * 55}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card group mx-auto block w-full max-w-[360px] transition-transform duration-150 active:scale-[0.99] lg:max-w-none"
            >
              {/* Exact 3:4 Cover Container matching generated artwork ratio */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border border-[#B98AC4]/25 bg-[#1D1423]">
                {coverSrc ? (
                  <Image
                    src={coverSrc}
                    alt={`Portada del proyecto ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={idx < 3}
                    className="work-mockup object-contain object-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.accent || "from-[#2d2040] via-[#1b1426] to-[#120e18]"} p-6`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#B98AC4]/30 bg-[#140E18]/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
                        {project.badges[0]}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-[#F1E8F4]/70">
                        {project.badges[1]}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-medium uppercase tracking-widest text-[#B98AC4]/80">
                        {project.previewEyebrow}
                      </p>
                      <h3 className="font-serif text-3xl leading-tight text-[#FAF8FB] italic">
                        {project.title}
                      </h3>
                      <p className="line-clamp-3 text-xs leading-relaxed text-[#F1E8F4]/70">
                        {project.description}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-3 text-[11px] font-medium text-[#F1E8F4]/60">
                      {project.domain}
                    </div>
                  </div>
                )}

                <ProjectHoverCollage
                  project={project}
                  collageBg={collageBg}
                />
              </div>

              {/* Minimal Footer Row */}
              <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-medium tracking-[-0.015em] text-[#FAF8FB] sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[#F1E8F4]/55">
                    {project.previewEyebrow}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#B98AC4] transition-colors duration-200 group-hover:text-[#F1E8F4] sm:text-sm">
                  Ver Proyecto
                  <ArrowUpRight className="work-arrow h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]" />
                </span>
              </div>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}

function ProjectSection({
  id,
  eyebrow,
  headingRegular,
  headingItalic,
  subcopy,
  items,
}: {
  id: string;
  eyebrow: string;
  headingRegular: string;
  headingItalic: string;
  subcopy: string;
  items: ProjectItem[];
}) {
  return (
    <section
      id={id}
      className="brand-section-glow relative scroll-mt-[76px] border-t border-[#B98AC4]/[0.12] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1120px] px-6 lg:px-10">
        <Reveal className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end lg:mb-10">
          <div>
            <BracketEyebrow label={eyebrow} />
            <h2 className="mt-3 text-[32px] leading-[1.1] font-medium tracking-[-0.025em] sm:text-[38px] lg:text-[42px]">
              <span className="text-[#FAF8FB]">{headingRegular} </span>
              <span className="font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                {headingItalic}
              </span>
            </h2>
          </div>

          <p className="max-w-[340px] text-[14.5px] leading-[1.6] text-[#F1E8F4]/65">
            {subcopy}
          </p>
        </Reveal>

        <ProjectCardGrid items={items} />
      </div>
    </section>
  );
}

export function Projects({ projects }: { projects?: ProjectItem[] }) {
  const { portfolio } = portfolioData;
  const items = projects && projects.length > 0 ? projects : portfolio.projects;
  const demoItems = items.filter((p) => p.category === "demo");
  const adminDemoItems = items.filter((p) => p.category === "admin-demo");
  const ownItems = items.filter(
    (p) => p.category !== "demo" && p.category !== "admin-demo"
  );

  return (
    <>
      {demoItems.length > 0 && (
        <ProjectSection
          id="sitios-demo"
          eyebrow="SITIOS WEB DEMO"
          headingRegular="Sitios Web"
          headingItalic="Demo"
          subcopy="Sitios demostrativos y propuestas visuales listas para explorar en vivo."
          items={demoItems}
        />
      )}

      {adminDemoItems.length > 0 && (
        <ProjectSection
          id="paneles-demo"
          eyebrow="PANELES ADMINISTRATIVOS DEMO"
          headingRegular="Paneles Administrativos"
          headingItalic="Demo"
          subcopy="Paneles de gestión y sistemas administrativos demostrativos en producción."
          items={adminDemoItems}
        />
      )}

      <ProjectSection
        id="proyectos"
        eyebrow="PROYECTOS O APPS PROPIAS"
        headingRegular="Proyectos o Apps"
        headingItalic="Propias"
        subcopy={portfolio.subcopy}
        items={ownItems}
      />
    </>
  );
}
