export interface HeroSlide {
  id: string;
  tag: string;
  eyebrow: string;
  title: string;
  italicTitle: string;
  description: string;
  accent: string;
  meta: string;
}

export interface ServiceRow {
  id: string;
  titleRegular: string;
  titleItalic: string;
  badge: string;
  description: string;
  icon: "globe" | "code" | "layers" | "sparkles" | "compass";
  previewLabel: string;
  previewHeading: string;
  previewDetail: string;
  idealFor: string[];
  ctaLabel: string;
  ctaHref: string;
  previewAccent: string;
}

export interface ProjectItem {
  id: string;
  domain: string;
  title: string;
  badges: [string, string];
  description: string;
  demoUrl: string;
  coverImage: string;
  accent: string;
  previewEyebrow: string;
  previewTitle: string;
  previewHighlights: string[];
  category?: "demo" | "admin-demo" | "own";
}

export interface WhyTab {
  id: string;
  titleRegular: string;
  titleItalic: string;
  heading: string;
  description: string;
  icon: "sparkles" | "code" | "shield" | "target";
  visualCaption: string;
  visualQuote: string;
  visualAccent: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
  image: string;
  icon: "globe" | "lightbulb" | "layers" | "rocket";
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  priceNote: string;
  delivery: string;
  featured?: boolean;
  tiersSummary?: string;
  features: string[];
  addonNote?: string;
  ctaLabel: string;
}

/**
 * Edita este archivo para personalizar todo el contenido de tu portafolio.
 */
export const portfolioData = {
  personal: {
    name: "Yocis · por Yerko",
    brand: "Yocis",
    brandSub: "por Yerko",
    role: "Analista Programador · Aplicaciones Web, Sistemas a Medida y WordPress",
    location: "Desde Chiloé para todo Chile · Remoto",
    whatsappDisplay: "+56 9 9743 5523",
    socials: {
      github: "https://github.com/yerko33",
      linkedin: "https://www.linkedin.com/in/yerko-guerra-soporte-ti/",
      whatsapp: "https://wa.me/56997435523",
      instagram: "https://www.instagram.com/yocis.2026/",
    },
  },

  hero: {
    titleRegular: "Soluciones Web",
    titleItalic: "a Medida de tu Marca",
    subheadline:
      "En Yocis —por Yerko, Analista Programador— diseñamos y desarrollamos aplicaciones web modernas en la nube, paneles administrativos, sistemas a medida y sitios en WordPress que ordenan tu propuesta y convierten visitas en clientes.",
    slides: [
      {
        id: "design",
        tag: "DISEÑO",
        eyebrow: "Cuidado de Marca",
        title: "Interfaces claras que",
        italicTitle: "representan tu negocio",
        description:
          "Cada proyecto refleja la identidad visual de tu marca, pensado para verse impecable y cargar rápido desde el celular.",
        accent: "from-[#3b335c]/70 via-[#221e33]/80 to-[#15141A]",
        meta: "Diseño Responsivo · UX/UI",
      },
      {
        id: "strategy",
        tag: "ESTRATEGIA",
        eyebrow: "Dos Frentes Claros",
        title: "Apps modernas o WordPress",
        italicTitle: "según lo que necesites",
        description:
          "Construimos aplicaciones web rápidas, catálogos, reservas y paneles a medida en la nube, y también sitios corporativos en WordPress.",
        accent: "from-[#2d3b4e]/70 via-[#1d2230]/80 to-[#15141A]",
        meta: "Apps Web · Paneles · WordPress",
      },
      {
        id: "results",
        tag: "RESULTADOS",
        eyebrow: "Presencia en Internet",
        title: "De la idea inicial",
        italicTitle: "a producción ágil",
        description:
          "Entrega llave en mano con SSL, SEO inicial y contacto directo por WhatsApp para que empieces a recibir consultas sin fricciones.",
        accent: "from-[#44314a]/70 via-[#251d2b]/80 to-[#15141A]",
        meta: "Velocidad · SEO · Nube",
      },
    ] as HeroSlide[],
    bottomLabelRegular: "Yocis",
    bottomLabelItalic: "por Yerko",
    bottomSubtext: "Analista Programador · Chiloé, Chile",
    tickerItems: [
      "Aplicaciones Web",
      "Sistemas a Medida",
      "Paneles Admin",
      "Catálogos & Reservas",
      "Sitios WordPress",
      "Identidad de Marca",
    ],
  },

  services: {
    eyebrow: "SERVICIOS",
    headingRegular: "Soluciones Concretas para",
    headingItalic: "cada Etapa de tu Negocio",
    subcopy:
      "Qué construimos y para qué tipo de negocio funciona cada alternativa. Los valores, plazos y entregables exactos los encuentras en Planes.",
    items: [
      {
        id: "landing-presencia",
        titleRegular: "Landing Pages de",
        titleItalic: "Conversión",
        badge: "Captación directa",
        description:
          "Una página clara y veloz diseñada para presentar tu oferta sin distracciones y convertir visitas desde el celular en consultas reales.",
        icon: "sparkles",
        previewLabel: "01 / LANDING PAGES",
        previewHeading: "Presencia profesional ágil para empezar a recibir clientes",
        previewDetail:
          "Enfocada en ordenar tu propuesta de valor en un recorrido limpio, transmitir confianza inmediata y facilitar el contacto directo sin pasos innecesarios.",
        idealFor: [
          "Profesionales independientes y oficios",
          "Emprendimientos que lanzan su primera web",
          "Negocios locales que venden por WhatsApp",
        ],
        ctaLabel: "Ver Plan Presencia",
        ctaHref: "#planes",
        previewAccent: "from-[#233242] via-[#19212c] to-[#15141A]",
      },
      {
        id: "sitios-profesionales",
        titleRegular: "Sitios Multipágina,",
        titleItalic: "Catálogos y Reservas",
        badge: "Sitio completo",
        description:
          "Plataformas estructuradas en varias secciones con catálogo filtrable o agendamiento online, respaldadas por un panel operativo propio para gestionar reservas, clientes y catálogo.",
        icon: "layers",
        previewLabel: "02 / SITIOS COMPLETOS",
        previewHeading: "Arquitectura escalable con operación diaria integrada",
        previewDetail:
          "Pensada para empresas que necesitan organizar distintas líneas de servicio, filtrar productos o recibir reservas online, administrando disponibilidad, citas, clientes y pagos desde su propio panel operativo.",
        idealFor: [
          "PyMEs con múltiples servicios o líneas de productos",
          "Turismo, cabañas, clínicas, talleres y agendamiento",
          "Negocios que gestionan reservas, pagos o catálogo a diario",
        ],
        ctaLabel: "Ver Plan Profesional",
        ctaHref: "#planes",
        previewAccent: "from-[#3a2a3f] via-[#221b28] to-[#15141A]",
      },
      {
        id: "paneles-sistemas",
        titleRegular: "Autogestión Visual",
        titleItalic: "y Sistemas a Medida",
        badge: "Opcional / A medida",
        description:
          "Panel privado para editar directamente textos, imágenes, colores y tipografías de tu sitio en cualquier plan, o desarrollo de sistemas web internos a medida.",
        icon: "code",
        previewLabel: "03 / AUTOGESTIÓN Y SISTEMAS",
        previewHeading: "Controla la apariencia de tu sitio o construye tu propia herramienta en la nube",
        previewDetail:
          "Complementa cualquier sitio con un panel de autogestión visual para cambiar contenidos y estética con autonomía, o desarrolla plataformas y dashboards privados para procesos específicos de tu empresa.",
        idealFor: [
          "Negocios que quieren editar textos, fotos, colores y fuentes sin depender de terceros",
          "Equipos que buscan complementar su panel operativo con control visual",
          "Operaciones que requieren herramientas o dashboards internos a medida",
        ],
        ctaLabel: "Consultar esta opción",
        ctaHref: "#contacto",
        previewAccent: "from-[#26353a] via-[#192226] to-[#15141A]",
      },
      {
        id: "mantenimiento-soporte",
        titleRegular: "Mantenimiento y",
        titleItalic: "Soporte Técnico",
        badge: "Acompañamiento",
        description:
          "Cuidado continuo o puntual para mantener tu sitio actualizado, respaldado y operativo, sin amarrarte a contratos mensuales si no los necesitas.",
        icon: "compass",
        previewLabel: "04 / SOPORTE Y MANTENIMIENTO",
        previewHeading: "Tranquilidad técnica cuando necesites cambios, respaldos o asesoría",
        previewDetail:
          "Ideal si quieres delegar actualizaciones de contenido, prevenir fallas con respaldos periódicos o recibir guía clara con tu dominio y correo.",
        idealFor: [
          "Sitios ya publicados que requieren ajustes periódicos",
          "Dueños de negocio sin tiempo para tareas técnicas",
          "Migraciones, renovaciones de dominio y prevención",
        ],
        ctaLabel: "Ver modalidad en Planes",
        ctaHref: "#planes",
        previewAccent: "from-[#322e42] via-[#1e1c28] to-[#15141A]",
      },
      {
        id: "wordpress-solicitud",
        titleRegular: "Sitios Web en",
        titleItalic: "WordPress",
        badge: "Solo a solicitud",
        description:
          "Servicio individual disponible únicamente si solicitas trabajar específicamente en WordPress, ya sea para un sitio nuevo o para mejorar uno existente.",
        icon: "globe",
        previewLabel: "05 / WORDPRESS · A SOLICITUD",
        previewHeading: "Opción puntual si tu equipo ya trabaja o prefiere WordPress",
        previewDetail:
          "Nuestro estándar principal son las aplicaciones web modernas en la nube por su velocidad y estabilidad, pero también desarrollamos en WordPress cuando lo requieres expresamente.",
        idealFor: [
          "Clientes que ya conocen el panel clásico de WordPress",
          "Sitios WordPress existentes que necesitan renovación",
          "Proyectos corporativos con requisito específico de CMS",
        ],
        ctaLabel: "Solicitar en WordPress",
        ctaHref: "#contacto",
        previewAccent: "from-[#2c2a44] via-[#1c1b29] to-[#15141A]",
      },
    ] as ServiceRow[],
  },

  pricing: {
    eyebrow: "PLANES Y VALORES",
    headingRegular: "Inversión Clara,",
    headingItalic: "Alcance Transparente",
    subcopy:
      "Valores referenciales en pesos chilenos (CLP) para que conozcas desde el inicio qué incluye cada alternativa.",
    footnote:
      "Forma de pago: 50% de anticipo al iniciar y 50% al aprobar la entrega preliminar. Incluye hasta 2 rondas consolidadas de revisión. Dominio y hosting siempre a nombre del cliente.",
    plans: [
      {
        id: "presencia",
        name: "Plan Presencia",
        subtitle: "Landing Page clara y rápida para recibir consultas directas.",
        priceLabel: "Desde $180.000",
        priceNote: "CLP · Pago único",
        delivery: "Entrega: 5 a 7 días hábiles",
        tiersSummary: "Base $180.000 · Estándar $220.000 · Completo $250.000",
        features: [
          "1 página continua (3 a 6 bloques: inicio, servicios, FAQ y contacto)",
          "Diseño responsive optimizado para celular",
          "Botón directo a WhatsApp y formulario de contacto",
          "Certificado SSL, publicación en tu dominio e indexación en Google",
          "Opción Google Maps, Analytics y Search Console (tramo Completo)",
        ],
        addonNote:
          "Opcional: Panel de Autogestión Visual — textos, fotos, colores y tipografías (+$90.000 CLP · pago único)",
        ctaLabel: "Cotizar Plan Presencia",
      },
      {
        id: "profesional",
        name: "Plan Profesional",
        subtitle:
          "Sitio multipágina con catálogo o reservas online + panel operativo incluido.",
        priceLabel: "Desde $350.000",
        priceNote: "CLP · Pago único",
        delivery: "Entrega: 10 a 14 días hábiles",
        featured: true,
        tiersSummary: "Base $350.000 · Estándar $450.000 · Completo $550.000",
        features: [
          "Hasta 5 páginas internas independientes (3–4 en tramo Base)",
          "Catálogo con categorías/filtros o sistema de agendamiento online",
          "Panel administrativo operativo incluido (reservas, citas, catálogo, clientes y pagos)",
          "Formularios avanzados, SEO On-Page, Google Analytics y Search Console",
          "SSL, seguridad reforzada, video guía (3 min) y apoyo en migración (tramo Completo)",
        ],
        addonNote:
          "Opcional: Panel de Autogestión Visual — textos, fotos, colores y tipografías (+$90.000 CLP · pago único)",
        ctaLabel: "Cotizar Plan Profesional",
      },
      {
        id: "mantenimiento",
        name: "Mantenimiento",
        subtitle: "Soporte y mejoras bajo demanda, sin contratos de permanencia.",
        priceLabel: "Bajo demanda",
        priceNote: "Sin suscripción fija",
        delivery: "Cobro puntual por requerimiento",
        tiersSummary: "Respaldos a medida: puntual, semanal, quincenal o mensual",
        features: [
          "Actualizaciones de textos, fotografías y ajustes menores",
          "Respaldos íntegros de sitio, bases de datos y verificación preventiva",
          "Orientación técnica para contratar o renovar dominio, hosting y SSL",
          "Pagas solo cuando necesitas un cambio o mejora",
        ],
        addonNote: "También disponible para sitios ya publicados",
        ctaLabel: "Consultar Soporte",
      },
    ] as PricingTier[],
  },

  about: {
    eyebrow: "SOBRE MÍ",
    statementRegular:
      "Detrás de Yocis estoy yo, Yerko — Analista Programador enfocado en potenciar negocios con",
    statementItalic: "criterio técnico, diseño y soluciones a medida.",
    centerEyebrow: "YOCIS · POR YERKO",
    centerParagraph1:
      "Construyo aplicaciones web modernas en la nube —como sitios interactivos, catálogos, reservas y paneles administrativos— y también desarrollo sitios corporativos en WordPress según lo que mejor se adapte a cada cliente.",
    centerParagraph2:
      "Trabajo desde Chiloé para todo Chile, combinando fundamentos técnicos con entregas ágiles llave en mano para cuidar tu marca y tu presencia en internet.",
    leftStats: [
      { value: "100%", label: "Llave en Mano" },
      { value: "2 Frentes", label: "Apps Web & WordPress" },
    ],
    rightStats: [
      { value: "5–14d", label: "Plazos Claros" },
      { value: "24/7", label: "Presencia en Internet" },
    ],
  },

  portfolio: {
    eyebrow: "PROYECTOS RECIENTES",
    headingRegular: "Conoce los Proyectos",
    headingItalic: "que Generan Impacto",
    subcopy:
      "Plataformas y herramientas web reales en producción, diseñadas con foco en utilidad, claridad y experiencia de usuario.",
    projects: [
      {
        id: "pulso-inversor",
        domain: "signalpulse-trading.vercel.app",
        title: "PulsoInversor",
        badges: ["PLATAFORMA WEB", "ANÁLISIS DE DATOS"],
        description:
          "Plataforma intuitiva de señales de inversión y análisis para Criptomonedas, Acciones (S&P 500, Nasdaq y Chile Top 50) y Divisas, con modo simple para principiantes, vista técnica avanzada y simulador.",
        demoUrl: "https://signalpulse-trading.vercel.app/",
        coverImage: "/projects/pulso-inversor.jpg",
        accent: "from-[#1d3142] via-[#17212b] to-[#111318]",
        previewEyebrow: "Cripto · Acciones · Forex",
        previewTitle: "Señales claras de inversión y simulador en tiempo real",
        previewHighlights: [
          "Top 100 Cripto",
          "Chile Top 50",
          "Modo Simple / Pro",
        ],
      },
      {
        id: "regala-cl",
        domain: "recomendador-de-regalos.vercel.app",
        title: "RegalaCL",
        badges: ["BUSCADOR INTELIGENTE", "MULTI-TIENDA CHILE"],
        description:
          "Recomendador multi-tienda en Chile que compara opciones en vivo en Falabella, Ripley, Paris, Abcdin, Jumbo y Santa Isabel, generando un Top 3 personalizado según intereses, ocasión y presupuesto en CLP.",
        demoUrl: "https://recomendador-de-regalos.vercel.app/",
        coverImage: "/projects/regala-cl.jpg",
        accent: "from-[#3c2724] via-[#251b1b] to-[#141215]",
        previewEyebrow: "Buscador Multi-tienda CL",
        previewTitle: "Encuentra el regalo perfecto en minutos",
        previewHighlights: [
          "10+ Tiendas de Chile",
          "Presupuesto CLP",
          "Top 3 por Categoría",
        ],
      },
      {
        id: "calculador-viajes-chile",
        domain: "planificador-mu-pied.vercel.app",
        title: "Calculador de Viajes Chile",
        badges: ["HERRAMIENTA INTERACTIVA", "DATOS OFICIALES CNE"],
        description:
          "Planificador de rutas por carretera en Chile con mapa interactivo, cálculo de peajes en horario normal y punta, cruce Canal de Chacao, paradas óptimas con precios oficiales de la CNE y división por pasajero.",
        demoUrl: "https://planificador-mu-pied.vercel.app/",
        coverImage: "/projects/calculador-viajes.jpg",
        accent: "from-[#222d47] via-[#191f2e] to-[#12141a]",
        previewEyebrow: "Peajes + Combustible CNE",
        previewTitle: "Calcula el costo real de viajar por carretera en Chile",
        previewHighlights: [
          "Peajes Normal / Punta",
          "Canal de Chacao",
          "Paradas Óptimas CNE",
        ],
      },
    ] as ProjectItem[],
  },

  why: {
    eyebrow: "POR QUÉ ELEGIRME",
    headingRegular: "Por Qué Soy el",
    headingItalic: "Aliado Ideal para ti",
    tabs: [
      {
        id: "medida",
        titleRegular: "Enfoque",
        titleItalic: "a Medida",
        heading: "Enfoque a Medida",
        description:
          "Cada negocio es distinto. No aplico plantillas genéricas sin sentido: escucho tus objetivos y diseño una solución pensada específicamente para tus clientes y tu rubro.",
        icon: "sparkles",
        visualCaption: "01 · SOLUCIÓN PERSONALIZADA",
        visualQuote:
          "Tu sitio debe hablar el idioma de tu marca, no el de una plantilla repetida.",
        visualAccent: "from-[#392e4a] via-[#211d2c] to-[#15141A]",
      },
      {
        id: "criterio",
        titleRegular: "Criterio",
        titleItalic: "Técnico",
        heading: "Criterio Técnico",
        description:
          "Como Analista Programador entiendo la lógica, la arquitectura y los datos detrás de cada sitio o sistema, eligiendo la tecnología que mejor resuelve tu necesidad.",
        icon: "code",
        visualCaption: "02 · ANALISTA PROGRAMADOR",
        visualQuote:
          "Base técnica sólida para construir soluciones estables, seguras y fáciles de escalar.",
        visualAccent: "from-[#243447] via-[#19212c] to-[#15141A]",
      },
      {
        id: "marca",
        titleRegular: "Cuidado",
        titleItalic: "de Marca",
        heading: "Cuidado de Marca",
        description:
          "Cuido la estética, el tono y la legibilidad de cada pantalla para proyectar una imagen profesional que genere confianza inmediata en internet.",
        icon: "shield",
        visualCaption: "03 · IDENTIDAD DIGITAL",
        visualQuote:
          "Una buena presencia digital eleva la percepción de valor desde el primer clic.",
        visualAccent: "from-[#3b2d35] via-[#231b21] to-[#15141A]",
      },
      {
        id: "agilidad",
        titleRegular: "Entregas",
        titleItalic: "Ágiles",
        heading: "Entregas Ágiles",
        description:
          "Integro flujos modernos de desarrollo que permiten iterar rápido, validar avances contigo en cada etapa y publicar sin demoras innecesarias.",
        icon: "target",
        visualCaption: "04 · VELOCIDAD CON CALIDAD",
        visualQuote:
          "Avances claros y comunicación directa desde el concepto hasta la publicación.",
        visualAccent: "from-[#253636] via-[#192224] to-[#15141A]",
      },
    ] as WhyTab[],
  },

  process: {
    eyebrow: "PROCESO",
    headingRegular: "Un Camino Claro del",
    headingItalic: "Concepto a la Creación",
    subcopy:
      "Cuatro etapas definidas con plazos transparentes, avances visibles y acompañamiento directo de principio a fin.",
    steps: [
      {
        number: "01",
        title: "Descubrir",
        duration: "Día 1 · Inicio",
        description:
          "Comenzamos entendiendo tu marca, tu público y tus objetivos. Definimos el alcance real, recopilamos tu logotipo, textos y fotos para trazar el mejor enfoque.",
        deliverables: ["Alcance y objetivos claros", "Brief de marca y contenidos"],
        image: "/process/etapa-1-descubrir.jpg",
        icon: "globe",
      },
      {
        number: "02",
        title: "Planificar",
        duration: "Días 2–3 · Estructura",
        description:
          "Estructuro la arquitectura del sitio o sistema, las secciones clave y el recorrido del visitante, priorizando velocidad y conversión desde el celular.",
        deliverables: ["Mapa de secciones y UX", "Enfoque mobile-first"],
        image: "/process/etapa-2-planificar.jpg",
        icon: "lightbulb",
      },
      {
        number: "03",
        title: "Diseñar y Construir",
        duration: "Días 4–12 · Desarrollo y revisión",
        description:
          "Diseño y programo tu solución a medida en un entorno privado de pruebas para que puedas revisar avances reales y aplicar hasta 2 rondas consolidadas de ajustes.",
        deliverables: ["Entorno privado de pruebas", "Hasta 2 rondas de revisión"],
        image: "/process/etapa-3-desarrollar.jpg",
        icon: "layers",
      },
      {
        number: "04",
        title: "Lanzar y Crecer",
        duration: "Día 7 / 14 · Entrega",
        description:
          "Publico tu proyecto llave en mano en tu dominio con certificado SSL, indexación inicial en Google, video guía de uso y soporte bajo demanda cuando lo necesites.",
        deliverables: ["Dominio, SSL y SEO inicial", "Video guía y soporte a medida"],
        image: "/process/etapa-4-lanzar.jpg",
        icon: "rocket",
      },
    ] as ProcessStep[],
  },

  contact: {
    headingLine1: "¿Buscas",
    headingLine2: "Colaborar?",
    headingItalic: "Envía un Mensaje",
    subcopy:
      "Cuéntame qué plan te interesa o qué necesita tu negocio. Respondemos directo desde Yocis para ayudarte a lanzar tu sitio o sistema web.",
    projectTypes: [
      "Plan Presencia (desde $180.000 CLP)",
      "Plan Profesional (desde $350.000 CLP)",
      "Mantenimiento / Soporte bajo demanda",
      "Sistema o App Web a Medida",
      "Sitio Web en WordPress (a solicitud)",
      "Consulta / Otro Proyecto",
    ],
  },
};
