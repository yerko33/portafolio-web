export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Full Stack" | "Frontend" | "Backend";
  tags: string[];
  accent: string;
  demoUrl: string;
  repoUrl: string;
  featured?: boolean;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  type: "work" | "education";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

/**
 * Edita este archivo para personalizar todo el contenido de tu portafolio.
 */
export const portfolioData = {
  personal: {
    name: "Yerko",
    fullName: "Yerko — Desarrollador Full Stack",
    brand: "yerko.dev",
    role: "Desarrollador Full Stack & Diseño de Interfaces",
    availability: "Disponible para nuevos proyectos",
    headline: "Construyo experiencias digitales rápidas, limpias y memorables.",
    subheadline:
      "Especializado en aplicaciones web modernas con React, Next.js y TypeScript. Transformo ideas complejas en productos intuitivos con obsesión por el detalle y el rendimiento.",
    location: "Santiago, Chile · Remoto",
    email: "hola@yerko.dev",
    cvUrl: "#contacto",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
  },

  about: {
    paragraphs: [
      "Soy un desarrollador apasionado por crear software que se sienta fluido, bien diseñado y útil desde el primer clic. Disfruto trabajar en la intersección entre la ingeniería de software y el diseño de producto.",
      "A lo largo de los últimos años he colaborado en el desarrollo de aplicaciones web escalables, sistemas de diseño y plataformas SaaS, siempre priorizando código mantenible, accesibilidad y tiempos de carga óptimos.",
    ],
    stats: [
      { value: "4+", label: "Años de experiencia" },
      { value: "20+", label: "Proyectos lanzados" },
      { value: "99%", label: "Enfoque en rendimiento" },
    ],
  },

  skills: [
    {
      category: "Frontend",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "HTML5 & CSS3",
        "Framer Motion",
      ],
    },
    {
      category: "Backend & Datos",
      items: [
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "GraphQL",
        "Supabase",
      ],
    },
    {
      category: "Herramientas & Cloud",
      items: ["Git & GitHub", "Vercel", "Docker", "Figma", "CI/CD", "Testing"],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: "pulse-analytics",
      title: "Pulse Analytics",
      description:
        "Panel de analítica en tiempo real para equipos SaaS con métricas de conversión, alertas configurables y reportes exportables.",
      category: "Full Stack",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      accent: "from-sky-500/25 via-indigo-500/15 to-transparent",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
      featured: true,
      year: "2026",
    },
    {
      id: "nova-commerce",
      title: "Nova Storefront",
      description:
        "Tienda e-commerce headless ultrarrápida con carrito persistente, búsqueda instantánea y checkout optimizado.",
      category: "Frontend",
      tags: ["React", "Next.js", "Stripe", "Tailwind CSS"],
      accent: "from-emerald-500/25 via-teal-500/15 to-transparent",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
      featured: true,
      year: "2025",
    },
    {
      id: "orbit-tasks",
      title: "Orbit Workspace",
      description:
        "Aplicación colaborativa de gestión de proyectos con tableros Kanban, atajos de teclado y sincronización en vivo.",
      category: "Full Stack",
      tags: ["TypeScript", "Node.js", "WebSockets", "Prisma"],
      accent: "from-violet-500/25 via-fuchsia-500/15 to-transparent",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
      year: "2025",
    },
    {
      id: "api-sentinel",
      title: "Sentinel API Monitor",
      description:
        "Servicio de monitoreo de uptime y latencia para endpoints críticos con notificaciones automáticas y página de estado pública.",
      category: "Backend",
      tags: ["Node.js", "Redis", "Docker", "PostgreSQL"],
      accent: "from-amber-500/25 via-orange-500/15 to-transparent",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
      year: "2024",
    },
  ] as Project[],

  experience: [
    {
      id: "exp-1",
      role: "Senior Frontend / Full Stack Developer",
      company: "Tech Studio Digital",
      period: "2024 — Presente",
      location: "Remoto",
      description:
        "Liderazgo técnico en el desarrollo de aplicaciones web en Next.js y arquitectura de sistemas de diseño compartidos.",
      highlights: [
        "Reduje el tiempo de carga inicial en un 42% migrando vistas clave a Server Components.",
        "Diseñé e implementé una librería interna de componentes accesibles usada en 4 productos.",
      ],
      type: "work",
    },
    {
      id: "exp-2",
      role: "Desarrollador Web Full Stack",
      company: "Innovación & Software",
      period: "2022 — 2024",
      location: "Santiago, Chile",
      description:
        "Desarrollo de plataformas SaaS B2B, integración de pasarelas de pago y optimización de APIs REST.",
      highlights: [
        "Construí el módulo de facturación y suscripciones atendiendo a más de 1.500 clientes activos.",
        "Automatización de pipelines CI/CD y pruebas automatizadas para despliegues continuos.",
      ],
      type: "work",
    },
    {
      id: "edu-1",
      role: "Ingeniería en Informática",
      company: "Universidad Tecnológica",
      period: "2018 — 2022",
      location: "Chile",
      description:
        "Formación en arquitectura de software, estructuras de datos, bases de datos relacionales y desarrollo web moderno.",
      highlights: [
        "Proyecto de título enfocado en aplicaciones web progresivas de alto rendimiento.",
      ],
      type: "education",
    },
  ] as ExperienceItem[],
};
