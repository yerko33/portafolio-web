import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { BracketEyebrow, Reveal } from "@/components/SemssyPrimitives";

interface WorkVisualConfig {
  frameBg: string;
  collageBg: string;
}

/* Harmonized with Yerko's official purple palette */
const visualConfigs: Record<string, WorkVisualConfig> = {
  "pulso-inversor": {
    frameBg: "#601E6E",
    collageBg: "#381343",
  },
  "regala-cl": {
    frameBg: "#824391",
    collageBg: "#601E6E",
  },
  "calculador-viajes-chile": {
    frameBg: "#381343",
    collageBg: "#211A24",
  },
};

function PulsoMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-t-[16px] bg-[#070b14] text-left text-slate-100 shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-gradient-to-br from-sky-400 to-emerald-400" />
          <span className="text-xs font-bold tracking-tight text-white">
            PulsoInversor
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
          <span className="rounded bg-sky-500/20 px-2 py-0.5 text-sky-300">
            Explorar
          </span>
          <span className="rounded bg-slate-800/80 px-2 py-0.5">Simulador</span>
        </div>
      </div>

      <div className="flex-1 space-y-3.5 p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-400">
            1 · Mercado
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-sky-500/60 bg-sky-500/15 p-2.5">
              <p className="text-[11px] font-bold text-white">Cripto</p>
              <p className="mt-0.5 text-[9px] text-slate-400">Top 100</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5">
              <p className="text-[11px] font-bold text-slate-200">Acciones</p>
              <p className="mt-0.5 text-[9px] text-slate-400">Chile Top 50</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5">
              <p className="text-[11px] font-bold text-slate-200">Forex</p>
              <p className="mt-0.5 text-[9px] text-slate-400">24 pares</p>
            </div>
          </div>
        </div>

        <div className="flex gap-1.5">
          {["1 Mes", "3 Meses", "6 Meses", "1 Año"].map((t, i) => (
            <span
              key={t}
              className={`rounded-lg px-2.5 py-1 text-[9px] font-semibold ${
                i === 0
                  ? "bg-white text-slate-950"
                  : "border border-slate-800 bg-slate-900 text-slate-400"
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="space-y-2 pt-1">
          {[
            { asset: "BTC / USD", score: "86%", badge: "Compra", tone: "emerald" },
            { asset: "NVDA · Nasdaq", score: "81%", badge: "Compra", tone: "emerald" },
            { asset: "SQM-B · Chile", score: "64%", badge: "Esperar", tone: "amber" },
            { asset: "ETH / USD", score: "79%", badge: "Compra", tone: "emerald" },
          ].map((row) => (
            <div
              key={row.asset}
              className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5"
            >
              <div>
                <p className="text-xs font-bold text-white">{row.asset}</p>
                <p className="tabular-nums text-[9px] text-slate-400">
                  Confianza técnica · {row.score}
                </p>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 text-[9px] font-bold ${
                  row.tone === "emerald"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {row.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RegalaMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-t-[16px] bg-[#faf8f5] text-left text-[#181614] shadow-2xl">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-[#be3a16]" />
          <span className="text-xs font-extrabold tracking-tight">
            Regala<span className="text-[#be3a16]">CL</span>
          </span>
        </div>
        <span className="rounded-full bg-[#fdf0ec] px-2.5 py-0.5 text-[9px] font-bold text-[#be3a16]">
          CHILE
        </span>
      </div>

      <div className="flex-1 space-y-3.5 p-5">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[#be3a16]">
            Buscador multi-tienda en Chile
          </p>
          <p className="mt-1 text-base font-extrabold leading-tight tracking-tight text-[#181614]">
            Encuentra el regalo perfecto en minutos
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { name: "Falabella", cls: "bg-[#eef7d6] text-[#3f6212]" },
            { name: "Ripley", cls: "bg-[#f3e8ff] text-[#6b21a8]" },
            { name: "Paris", cls: "bg-[#e0f2fe] text-[#0369a1]" },
            { name: "Jumbo", cls: "bg-[#dcfce7] text-[#15803d]" },
            { name: "Abcdin", cls: "bg-[#ffedd5] text-[#c2410c]" },
          ].map((s) => (
            <span
              key={s.name}
              className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold ${s.cls}`}
            >
              {s.name}
            </span>
          ))}
        </div>

        <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
          <p className="text-[10px] font-bold text-[#181614]">
            1. ¿Cuáles son sus intereses?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Tecnología", "Café & Vinos", "Outdoor", "Música", "Hogar"].map(
              (chip, i) => (
                <span
                  key={chip}
                  className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${
                    i < 2
                      ? "bg-[#be3a16] text-white"
                      : "border border-black/15 text-[#5c564f]"
                  }`}
                >
                  {chip}
                </span>
              )
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-[#f4f0ea] p-2.5">
              <p className="text-[8px] font-semibold text-[#5c564f]">
                PRESUPUESTO
              </p>
              <p className="mt-0.5 tabular-nums text-[11px] font-bold text-[#181614]">
                $20.000 – $60.000
              </p>
            </div>
            <div className="rounded-lg bg-[#f4f0ea] p-2.5">
              <p className="text-[8px] font-semibold text-[#5c564f]">
                RESULTADO
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#0f766e]">
                Top 3 en vivo
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-[#be3a16] py-2 text-center text-[10px] font-bold text-white">
            Buscar recomendaciones en Chile
          </div>
        </div>
      </div>
    </div>
  );
}

function ViajesMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-t-[16px] bg-[#f8fafc] text-left text-slate-900 shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-blue-600" />
          <span className="text-xs font-extrabold tracking-tight text-slate-900">
            Calculador de Viajes Chile
          </span>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
          CNE al día
        </span>
      </div>

      <div className="flex-1 space-y-3 p-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold text-slate-900">
            Configura tu viaje por carretera
          </p>
          <div className="mt-2.5 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px]">
              <span className="font-semibold text-emerald-700">Origen</span>
              <span className="font-medium text-slate-800">
                Santiago, Metropolitana
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px]">
              <span className="font-semibold text-blue-700">Destino</span>
              <span className="font-medium text-slate-800">
                Puerto Montt, Los Lagos
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-center">
              <p className="text-[8px] font-semibold text-blue-700">PEAJES</p>
              <p className="mt-0.5 tabular-nums text-[11px] font-extrabold text-slate-900">
                $34.200
              </p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-2 text-center">
              <p className="text-[8px] font-semibold text-emerald-700">
                BENCINA CNE
              </p>
              <p className="mt-0.5 tabular-nums text-[11px] font-extrabold text-slate-900">
                $68.500
              </p>
            </div>
            <div className="rounded-lg bg-slate-100 p-2 text-center">
              <p className="text-[8px] font-semibold text-slate-600">
                POR PERSONA
              </p>
              <p className="mt-0.5 tabular-nums text-[11px] font-extrabold text-slate-900">
                $25.675
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-blue-50 p-4">
          <div className="flex items-center justify-between text-[9px] font-semibold text-slate-600">
            <span>Ruta 5 Sur · 1.032 km</span>
            <span className="text-blue-700">2 paradas óptimas</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="h-1 flex-1 rounded-full bg-blue-600/30">
              <span className="block h-full w-2/3 rounded-full bg-blue-600" />
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          </div>
          <p className="mt-2.5 text-[9px] text-slate-500">
            Incluye tarifa normal/punta, cruce Canal de Chacao y descuentos por
            distribuidora.
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectMockup({ id }: { id: string }) {
  if (id === "pulso-inversor") return <PulsoMockup />;
  if (id === "regala-cl") return <RegalaMockup />;
  return <ViajesMockup />;
}

/** Full-bleed tilted multi-screen layout collage revealed on hover (250ms ease-out) */
function ProjectHoverCollage({
  project,
  collageBg,
}: {
  project: ProjectItem;
  collageBg: string;
}) {
  return (
    <div
      style={{ backgroundColor: collageBg }}
      className="work-collage pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
    >
      <div className="grid h-[126%] w-[126%] -translate-x-[10%] -translate-y-[8%] -rotate-12 grid-cols-2 gap-4 p-4">
        <div className="flex flex-col justify-between rounded-2xl bg-[#140E18] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            {project.badges[0]}
          </span>
          <div>
            <p className="font-serif text-2xl italic leading-tight">
              {project.title}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[#F1E8F4]/70">
              {project.previewEyebrow}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#211A24] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            En Producción
          </span>
          <div className="space-y-1.5">
            {project.previewHighlights.map((h) => (
              <div
                key={h}
                className="rounded-lg border border-[#B98AC4]/20 bg-[#381343]/40 px-2.5 py-1.5 text-[11px] font-medium text-[#F1E8F4]"
              >
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8FB] p-5 text-[#211A24] shadow-xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#746B78]">
            {project.domain}
          </span>
          <p className="text-sm font-bold leading-snug text-[#211A24]">
            {project.previewTitle}
          </p>
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#601E6E] px-3 py-1 text-[10px] font-semibold text-[#FAF8FB]">
            Abrir sitio <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#1C1223] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            {project.badges[1]}
          </span>
          <p className="line-clamp-4 text-xs leading-relaxed text-[#F1E8F4]/75">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const { portfolio } = portfolioData;

  return (
    <section
      id="proyectos"
      className="brand-section-glow relative border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Refined Split Header */}
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
          <div>
            <BracketEyebrow label={portfolio.eyebrow} />
            <h2 className="mt-3.5 text-[34px] leading-[1.1] font-medium tracking-[-0.025em] sm:text-[42px] lg:text-[46px]">
              <span className="block text-[#FAF8FB]">Proyectos</span>
              <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                Destacados
              </span>
            </h2>
          </div>

          <p className="max-w-[340px] text-[15px] leading-[1.6] text-[#F1E8F4]/65">
            {portfolio.subcopy}
          </p>
        </Reveal>

        {/* Webify 2-Column Card Grid harmonized with official purple palette */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {portfolio.projects.map((project: ProjectItem, idx: number) => {
            const config = visualConfigs[project.id] ?? {
              frameBg: "#601E6E",
              collageBg: "#381343",
            };

            return (
              <Reveal key={project.id} delay={idx * 60}>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-card group block transition-transform duration-150 active:scale-[0.99]"
                >
                  {/* Rounded Colored Cover Container (~5:6) with top/left/right inset */}
                  <div
                    style={{ backgroundColor: config.frameBg }}
                    className="relative aspect-[532/600] w-full overflow-hidden rounded-[20px] border border-[#B98AC4]/25 px-7 pt-7 pb-0 sm:px-10 sm:pt-10 sm:pb-0"
                  >
                    <div className="work-mockup h-full w-full transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]">
                      <ProjectMockup id={project.id} />
                    </div>

                    <ProjectHoverCollage
                      project={project}
                      collageBg={config.collageBg}
                    />
                  </div>

                  {/* Minimal Footer Row */}
                  <div className="mt-4 flex items-center justify-between gap-4 px-1">
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-[#FAF8FB] sm:text-xl">
                      {project.title}
                    </h3>

                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B98AC4] transition-colors duration-200 group-hover:text-[#F1E8F4]">
                      Ver Proyecto
                      <ArrowUpRight className="work-arrow h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
