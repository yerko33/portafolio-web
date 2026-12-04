export interface Project {
  id: string;
  domain: string;
  title: string;
  tagline: string;
  description: string;
  category: "Plataformas" | "Herramientas";
  tags: string[];
  accent: string;
  demoUrl: string;
  year: string;
  previewBadge: string;
  previewHeadline: string;
  previewMetrics: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  tags: string[];
  description: string;
  ctaLabel: string;
  visualLabel: string;
  visualTitle: string;
  visualAccent: string;
}

export interface ExpertiseSkill {
  label: string;
  percent: number;
  icon: "layout" | "cpu" | "globe" | "sparkles";
}

export interface FunFactItem {
  value: string;
  label: string;
  description: string;
  icon: "heart" | "rocket" | "briefcase" | "award";
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Edita este archivo para personalizar todo el contenido de tu portafolio.
 */
export const portfolioData = {
  personal: {
    firstName: "Yerko",
    lastName: "Dev",
    name: "Yerko",
    brandFirst: "YERKO",
    brandSecond: "DEV",
    role: "Analista Programador & Desarrollador Web",
    greeting: "Hola — Soy",
    heroSubtitleLine1: "ANALISTA",
    heroSubtitleHighlight: "PROGRAMADOR",
    heroSubtitleLine3: "& DESARROLLADOR WEB",
    subheadline:
      "Diseño y desarrollo sitios web y sistemas a medida que cuidan tu marca y fortalecen tu presencia en internet, combinando criterio técnico con entregas ágiles.",
    location: "Chile · Trabajo Remoto",
    email: "hola@yerko.dev",
    socials: {
      github: "https://github.com/yerko33",
      linkedin: "https://linkedin.com",
    },
    heroBadges: {
      topLeft: {
        value: "100%",
        label: "Soluciones a medida",
      },
      bottomLeft: {
        value: "Web & WP",
        label: "Sitios y Sistemas",
      },
      right: {
        title: "Analista Programador",
        subtitle: "Marca y rendimiento",
      },
    },
  },

  topMarquee: [
    "SITIOS A MEDIDA",
    "WORDPRESS",
    "SISTEMAS WEB",
    "IDENTIDAD DE MARCA",
    "PRESENCIA DIGITAL",
    "DESARROLLO ÁGIL",
  ],

  about: {
    headingStart: "Soy un",
    headingHighlight: "Analista Programador",
    headingEnd: "enfocado en crear soluciones web a medida.",
    paragraphs: [
      "Tengo experiencia desarrollando sitios web en WordPress y actualmente construyo sistemas y plataformas web a medida para clientes que buscan destacar en internet.",
      "No me limito a una sola tecnología: evalúo cada proyecto con criterio técnico para elegir la mejor arquitectura, cuidando siempre la identidad de tu marca y apalancando flujos modernos de desarrollo acelerado para lograr resultados sólidos.",
    ],
    expertiseTitle: "Mi Enfoque Técnico",
    expertise: [
      { label: "Sitios Web & WordPress", percent: 95, icon: "globe" },
      { label: "Sistemas & Apps a Medida", percent: 92, icon: "cpu" },
      { label: "Cuidado de Marca & UX", percent: 94, icon: "layout" },
      { label: "Flujos Modernos & Agilidad", percent: 96, icon: "sparkles" },
    ] as ExpertiseSkill[],
    capabilitiesTicker: [
      "WordPress",
      "Sistemas Web",
      "UX / UI",
      "SEO Técnico",
      "Identidad Digital",
      "Vercel Cloud",
    ],
  },

  services: {
    headingLine1: "De la Idea al Lanzamiento",
    headingLine2Prefix: "Creo",
    headingHighlight: "Soluciones Digitales",
    subtitle:
      "Ayudo a emprendedores, marcas y empresas a mejorar su presencia en internet con sitios claros, rápidos y hechos a su medida.",
    items: [
      {
        number: "01",
        title: "SITIOS WEB EN WORDPRESS",
        tags: ["WordPress", "Corporativos", "Autogestión", "Responsivo"],
        description:
          "Sitios profesionales en WordPress pensados para representar fielmente tu marca, fáciles de administrar y optimizados para cargar rápido en cualquier dispositivo.",
        ctaLabel: "COTIZAR SITIO WEB",
        visualLabel: "WORDPRESS A MEDIDA",
        visualTitle: "Presencia sólida y autogestionable",
        visualAccent: "from-[#c6ff2e]/20 via-emerald-500/10 to-transparent",
      },
      {
        number: "02",
        title: "SISTEMAS Y APPS A MEDIDA",
        tags: ["Aplicaciones", "Plataformas", "Integraciones", "Escalables"],
        description:
          "Desarrollo de herramientas digitales, buscadores, calculadoras y plataformas web personalizadas que resuelven necesidades concretas de tu negocio.",
        ctaLabel: "VER SISTEMAS",
        visualLabel: "SISTEMAS WEB",
        visualTitle: "Software diseñado para tus objetivos",
        visualAccent: "from-sky-400/20 via-[#c6ff2e]/10 to-transparent",
      },
      {
        number: "03",
        title: "CUIDADO DE MARCA Y UX",
        tags: ["Identidad", "Experiencia", "Claridad", "Conversión"],
        description:
          "Cada pantalla se diseña cuidando tu identidad visual, la legibilidad y la experiencia del usuario para transmitir confianza desde el primer segundo.",
        ctaLabel: "MEJORAR MI MARCA",
        visualLabel: "MARCA & DISEÑO",
        visualTitle: "Estética coherente que genera confianza",
        visualAccent: "from-amber-400/20 via-[#c6ff2e]/10 to-transparent",
      },
      {
        number: "04",
        title: "PRESENCIA EN INTERNET",
        tags: ["SEO Técnico", "Velocidad", "Despliegue", "Soporte"],
        description:
          "Optimización de rendimiento, estructura clara para buscadores y acompañamiento continuo para que tu sitio sea una herramienta real de crecimiento.",
        ctaLabel: "OPTIMIZAR PRESENCIA",
        visualLabel: "RENDIMIENTO & SEO",
        visualTitle: "Sitios rápidos listos para posicionarse",
        visualAccent: "from-indigo-400/20 via-[#c6ff2e]/10 to-transparent",
      },
    ] as ServiceItem[],
  },

  funFacts: {
    eyebrow: "ENFOQUE Y RESPALDO",
    headingPrefix: "Compromiso que Refleja",
    headingHighlight: "Criterio",
    headingSuffix: "y Resultados",
    items: [
      {
        value: "100%",
        label: "A LA MEDIDA",
        description:
          "Cada proyecto se adapta a la identidad y objetivos reales de tu negocio.",
        icon: "heart",
      },
      {
        value: "360°",
        label: "DE IDEA A PRODUCCIÓN",
        description:
          "Acompañamiento completo desde el análisis hasta la publicación online.",
        icon: "rocket",
      },
      {
        value: "WP+",
        label: "WORDPRESS Y SISTEMAS",
        description:
          "Experiencia en sitios corporativos y plataformas web interactivas.",
        icon: "briefcase",
      },
      {
        value: "24/7",
        label: "PRESENCIA DIGITAL",
        description:
          "Sitios veloces, claros y listos para representar tu marca en todo momento.",
        icon: "award",
      },
    ] as FunFactItem[],
  },

  portfolio: {
    eyebrow: "MI PORTAFOLIO",
    headingPrefix: "Proyectos Reales",
    headingHighlight: "En Producción",
    subtitle:
      "Una selección de plataformas y herramientas web desarrolladas con enfoque en claridad, utilidad real y experiencia de usuario.",
    projects: [
      {
        id: "pulso-inversor",
        domain: "signalpulse-trading.vercel.app",
        title: "PulsoInversor",
        tagline: "Plataforma de señales claras de inversión y simulador",
        description:
          "Plataforma web de análisis financiero para Criptomonedas, Acciones (S&P 500, Nasdaq y Chile Top 50) y Divisas, con modo simple para principiantes, análisis técnico y simulador.",
        category: "Plataformas",
        tags: ["Análisis de Datos", "Multi-mercado", "Simulador"],
        accent: "from-sky-500/25 via-emerald-500/15 to-transparent",
        demoUrl: "https://signalpulse-trading.vercel.app/",
        year: "2026",
        previewBadge: "Cripto · Acciones · Forex",
        previewHeadline: "Señales claras para invertir mejor",
        previewMetrics: ["Top 100 Cripto", "Chile Top 50", "Modo Simple / Pro"],
      },
      {
        id: "regala-cl",
        domain: "recomendador-de-regalos.vercel.app",
        title: "RegalaCL",
        tagline: "Recomendador inteligente multi-tienda en Chile",
        description:
          "Buscador que compara opciones en vivo en Falabella, Ripley, Paris, Abcdin, Jumbo y Santa Isabel, generando un Top 3 personalizado según intereses, ocasión y presupuesto en CLP.",
        category: "Plataformas",
        tags: ["Búsqueda en Vivo", "Comparador", "Top 3 Inteligente"],
        accent: "from-orange-500/25 via-rose-500/15 to-transparent",
        demoUrl: "https://recomendador-de-regalos.vercel.app/",
        year: "2026",
        previewBadge: "Buscador Multi-tienda CL",
        previewHeadline: "Encuentra el regalo perfecto en minutos",
        previewMetrics: ["10+ Tiendas", "Presupuesto CLP", "Top 3 por Categoría"],
      },
      {
        id: "calculador-viajes-chile",
        domain: "planificador-mu-pied.vercel.app",
        title: "Calculador de Viajes Chile",
        tagline: "Planificador de peajes, combustible CNE y rutas",
        description:
          "Herramienta interactiva que calcula el costo real de viajar por carretera en Chile: peajes normal/punta, cruce Canal de Chacao, paradas óptimas con precios oficiales CNE y división de gastos.",
        category: "Herramientas",
        tags: ["Mapas Interactivos", "Datos CNE", "Cálculo de Rutas"],
        accent: "from-blue-500/25 via-indigo-500/15 to-transparent",
        demoUrl: "https://planificador-mu-pied.vercel.app/",
        year: "2026",
        previewBadge: "Precios Oficiales CNE",
        previewHeadline: "Estima peajes, bencina y paradas óptimas",
        previewMetrics: ["Peajes Punta/Normal", "Canal de Chacao", "División por Pasajero"],
      },
    ] as Project[],
  },

  approach: {
    eyebrow: "MI PROCESO",
    headingLine1: "Ideas que se Convierten en Soluciones",
    headingLine2Prefix: "Criterio Técnico.",
    headingHighlight: "Resultados Reales.",
    steps: [
      {
        number: "01",
        title: "Análisis",
        description:
          "Entiendo tu negocio, tus clientes y tus objetivos para definir qué solución necesita realmente tu marca.",
      },
      {
        number: "02",
        title: "Diseño y Marca",
        description:
          "Estructuro una interfaz clara, moderna y coherente con tu identidad visual para destacar en internet.",
      },
      {
        number: "03",
        title: "Desarrollo",
        description:
          "Construyo el sitio o sistema eligiendo las herramientas óptimas, con control técnico y flujos ágiles.",
      },
      {
        number: "04",
        title: "Lanzamiento",
        description:
          "Publico tu proyecto optimizado en la nube, listo para recibir clientes y evolucionar junto a tu negocio.",
      },
    ] as ApproachStep[],
  },

  dualMarquee: {
    row1: [
      "ANALISTA PROGRAMADOR",
      "WORDPRESS",
      "SISTEMAS A MEDIDA",
      "PRESENCIA DIGITAL",
    ],
    row2: [
      "IDENTIDAD DE MARCA",
      "DISEÑO RESPONSIVO",
      "RENDIMIENTO",
      "SOLUCIONES WEB",
    ],
  },

  midCta: {
    eyebrow: "TRABAJEMOS JUNTOS",
    headingPrefix: "¿Tienes una idea? Convirtámosla en algo",
    headingHighlight: "memorable.",
    subtitle:
      "Ya sea renovar tu presencia en internet, crear un sitio en WordPress o desarrollar un sistema web a medida, conversemos sobre cómo llevar tu proyecto a producción.",
    ctaLabel: "HABLEMOS",
  },

  faqs: {
    eyebrow: "PREGUNTAS FRECUENTES",
    headingPrefix: "Preguntas",
    headingHighlight: "Frecuentes",
    subtitle:
      "Algunas dudas comunes antes de comenzar un sitio web o sistema a medida conmigo.",
    items: [
      {
        question: "¿Qué tipo de proyectos desarrollas?",
        answer:
          "Desarrollo tanto sitios web corporativos y landing pages en WordPress como sistemas y aplicaciones web a medida (buscadores, plataformas interactivas, calculadoras y herramientas digitales), siempre adaptados a la marca y objetivos de cada cliente.",
      },
      {
        question: "¿Cuál es tu formación y experiencia?",
        answer:
          "Soy Analista Programador de profesión. Cuento con experiencia creando sitios en WordPress y actualmente desarrollo sistemas y plataformas web modernas combinando análisis de requerimientos, criterio técnico y flujos ágiles de desarrollo.",
      },
      {
        question: "¿Trabajas con una tecnología fija o según el proyecto?",
        answer:
          "Trabajo de forma flexible y orientada a resultados: primero analizamos qué necesita tu negocio y luego elijo la plataforma o arquitectura más conveniente, priorizando velocidad, facilidad de uso y mantenimiento.",
      },
      {
        question: "¿Puedes renovar o mejorar un sitio web que ya existe?",
        answer:
          "Sí. Puedo rediseñar tu sitio actual para alinear mejor tu identidad de marca, mejorar la experiencia en celulares, optimizar tiempos de carga y ordenar el contenido para mejorar tu presencia en internet.",
      },
      {
        question: "¿Cómo es el proceso de trabajo desde el primer contacto?",
        answer:
          "Partimos con una conversación breve para entender tu idea y objetivos. Luego definimos el alcance, diseño una propuesta visual alineada a tu marca, desarrollo el proyecto con revisiones claras y lo publicamos listo para usar.",
      },
    ] as FaqItem[],
  },

  contact: {
    eyebrow: "CONTACTO",
    headingPrefix: "Creemos algo",
    headingHighlight: "increíble",
    headingSuffix: "juntos.",
    subtitle:
      "Cuéntame sobre tu negocio o proyecto y veamos cómo potenciar tu presencia digital con una solución a tu medida.",
    formTitle: "Envíame un mensaje",
    formSubtitle:
      "Completa el formulario y te responderé a la brevedad para conversar.",
    projectTypes: [
      "Sitio Web en WordPress",
      "Sistema o Plataforma Web a medida",
      "Rediseño y mejora de presencia digital",
      "Otro proyecto / Consulta",
    ],
  },
};
