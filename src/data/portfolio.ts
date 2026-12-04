export interface Project {
  id: string;
  domain: string;
  title: string;
  description: string;
  category: "Plataformas" | "Herramientas";
  tags: string[];
  accent: string;
  demoUrl: string;
  repoUrl?: string;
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
    fullName: "Yerko — Analista Programador",
    brand: "yerko.dev",
    role: "Analista Programador · Soluciones Web y Sistemas a Medida",
    availability: "Disponible para nuevos proyectos",
    headline: "Creo soluciones digitales a la medida de tu marca y negocio.",
    highlightPhrase: "marca y negocio.",
    subheadline:
      "Soy Analista Programador. Diseño y desarrollo sitios web y sistemas a medida que potencian tu presencia en internet, combinando criterio técnico, cuidado visual y un flujo de trabajo ágil.",
    location: "Chile · Trabajo remoto",
    email: "hola@yerko.dev",
    socials: {
      github: "https://github.com/yerko33",
      linkedin: "https://linkedin.com",
    },
  },

  about: {
    paragraphs: [
      "Soy Analista Programador con experiencia creando sitios web en WordPress y desarrollando sistemas y aplicaciones web a medida. Mi foco está en comprender primero los objetivos de cada cliente para construir soluciones claras, rápidas y fieles a su identidad de marca.",
      "Trabajo con una mirada práctica y orientada a resultados: elijo la arquitectura y las herramientas más adecuadas para cada caso. Combino fundamentos sólidos de programación con flujos modernos de desarrollo acelerado para llevar ideas desde el análisis inicial hasta producción con altos estándares de calidad.",
    ],
    stats: [
      { value: "100%", label: "A la medida de tu marca" },
      { value: "360°", label: "Web, sistemas y presencia" },
      { value: "Ágil", label: "De la idea a producción" },
    ],
  },

  skills: [
    {
      category: "Sitios Web & WordPress",
      items: [
        "WordPress a medida",
        "Sitios corporativos",
        "Landing pages",
        "Diseño responsivo",
        "Optimización de carga",
        "Autogestión de contenido",
      ],
    },
    {
      category: "Sistemas & Apps Web",
      items: [
        "Aplicaciones a medida",
        "Plataformas interactivas",
        "Integración de APIs",
        "Calculadoras y buscadores",
        "Cuentas y datos",
        "Despliegue en la nube",
      ],
    },
    {
      category: "Marca & Presencia Digital",
      items: [
        "Análisis de requerimientos",
        "Experiencia de usuario",
        "Cuidado de marca",
        "SEO técnico",
        "Prototipado rápido",
        "Soporte y evolución",
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: "pulso-inversor",
      domain: "signalpulse-trading.vercel.app",
      title: "PulsoInversor",
      description:
        "Plataforma web de análisis y señales de inversión para Criptomonedas, Acciones (S&P 500, Nasdaq y Chile Top 50) y Divisas, con modo simple para principiantes, vista técnica avanzada y simulador de cartera.",
      category: "Plataformas",
      tags: ["Análisis de Datos", "Multi-mercado", "Simulador", "Modo Simple/Pro"],
      accent: "from-sky-500/25 via-emerald-500/15 to-transparent",
      demoUrl: "https://signalpulse-trading.vercel.app/",
      featured: true,
      year: "2026",
    },
    {
      id: "regala-cl",
      domain: "recomendador-de-regalos.vercel.app",
      title: "RegalaCL",
      description:
        "Recomendador inteligente multi-tienda para Chile que compara opciones en vivo en Falabella, Ripley, Paris, Abcdin, Jumbo y Santa Isabel, generando un Top 3 personalizado según presupuesto, intereses y ocasión.",
      category: "Plataformas",
      tags: ["Búsqueda en Vivo", "Comparador Multi-tienda", "Personalización", "Favoritos"],
      accent: "from-orange-500/25 via-rose-500/15 to-transparent",
      demoUrl: "https://recomendador-de-regalos.vercel.app/",
      featured: true,
      year: "2026",
    },
    {
      id: "calculador-viajes-chile",
      domain: "planificador-mu-pied.vercel.app",
      title: "Calculador de Viajes Chile",
      description:
        "Planificador interactivo de rutas por carretera en Chile que estima costos reales de peajes (horario normal y punta), cruce Canal de Chacao, paradas óptimas de combustible con precios oficiales CNE y división por pasajero.",
      category: "Herramientas",
      tags: ["Mapas Interactivos", "Datos Oficiales CNE", "Cálculo de Rutas", "UX Clara"],
      accent: "from-indigo-500/25 via-blue-500/15 to-transparent",
      demoUrl: "https://planificador-mu-pied.vercel.app/",
      featured: true,
      year: "2026",
    },
  ] as Project[],

  experience: [
    {
      id: "exp-1",
      role: "Desarrollo de Sistemas y Sitios Web a Medida",
      company: "Independiente · Soluciones Digitales",
      period: "Actualidad",
      location: "Chile · Remoto",
      description:
        "Diseño y construcción de aplicaciones web interactivas, herramientas digitales y sitios personalizados enfocados en potenciar la presencia en internet y resolver necesidades concretas.",
      highlights: [
        "Desarrollo integral de plataformas en producción como PulsoInversor, RegalaCL y Calculador de Viajes Chile.",
        "Acompañamiento de principio a fin: levantamiento de requerimientos, diseño cuidado de marca y despliegue optimizado.",
      ],
      type: "work",
    },
    {
      id: "exp-2",
      role: "Desarrollo Web en WordPress",
      company: "Proyectos Web para Clientes",
      period: "Experiencia continua",
      location: "Chile",
      description:
        "Implementación, personalización y mejora de sitios web en WordPress para negocios, marcas personales y emprendimientos.",
      highlights: [
        "Diseño adaptable a dispositivos móviles respetando la identidad visual y objetivos comerciales de cada marca.",
        "Optimización de rendimiento, estructura orientada a posicionamiento (SEO) y facilidad de autogestión.",
      ],
      type: "work",
    },
    {
      id: "edu-1",
      role: "Analista Programador",
      company: "Formación Profesional en Informática",
      period: "Título Profesional",
      location: "Chile",
      description:
        "Formación en análisis de sistemas, lógica de programación, modelamiento de datos, arquitectura de software y desarrollo de soluciones web.",
      highlights: [
        "Criterio técnico para estructurar proyectos, evaluar herramientas adecuadas y asegurar soluciones estables y escalables.",
      ],
      type: "education",
    },
  ] as ExperienceItem[],
};
