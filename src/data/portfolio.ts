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
  description: string;
  icon: "globe" | "code" | "layers" | "sparkles" | "compass";
  previewLabel: string;
  previewHeading: string;
  previewDetail: string;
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
  description: string;
  icon: "globe" | "lightbulb" | "layers" | "rocket";
}

/**
 * Edita este archivo para personalizar todo el contenido de tu portafolio.
 */
export const portfolioData = {
  personal: {
    name: "Yerko",
    brand: "Yerko",
    role: "Analista Programador · Soluciones Web a Medida",
    location: "Chile · Trabajo Remoto",
    email: "hola@yerko.dev",
    socials: {
      github: "https://github.com/yerko33",
      linkedin: "https://www.linkedin.com/in/yerko-guerra-soporte-ti/",
      whatsapp: "https://wa.me/56997435523",
      instagram: "",
    },
  },

  hero: {
    titleRegular: "Soluciones Web",
    titleItalic: "a Medida de tu Marca",
    subheadline:
      "Soy Analista Programador. Diseño y desarrollo sitios web en WordPress y sistemas a medida que fortalecen tu presencia en internet con criterio técnico, claridad visual y resultados reales.",
    slides: [
      {
        id: "design",
        tag: "DISEÑO",
        eyebrow: "Cuidado de Marca",
        title: "Interfaces claras que",
        italicTitle: "representan tu negocio",
        description:
          "Cada proyecto refleja la identidad visual de tu marca, cuidando tipografía, orden y experiencia en celulares.",
        accent: "from-[#3b335c]/70 via-[#221e33]/80 to-[#15141A]",
        meta: "Diseño Responsivo · UX/UI",
      },
      {
        id: "strategy",
        tag: "ESTRATEGIA",
        eyebrow: "Analista Programador",
        title: "La herramienta exacta",
        italicTitle: "para cada objetivo",
        description:
          "Desde sitios autogestionables en WordPress hasta sistemas web a medida, eligiendo siempre la arquitectura adecuada.",
        accent: "from-[#2d3b4e]/70 via-[#1d2230]/80 to-[#15141A]",
        meta: "WordPress · Sistemas Web",
      },
      {
        id: "results",
        tag: "RESULTADOS",
        eyebrow: "Presencia en Internet",
        title: "De la idea inicial",
        italicTitle: "a producción ágil",
        description:
          "Combino fundamentos técnicos con flujos modernos de desarrollo para lanzar soluciones rápidas, estables y escalables.",
        accent: "from-[#44314a]/70 via-[#251d2b]/80 to-[#15141A]",
        meta: "Velocidad · SEO · Nube",
      },
    ] as HeroSlide[],
    bottomLabelRegular: "Enfoque",
    bottomLabelItalic: "a Medida",
    bottomSubtext: "Analista Programador · Chile",
    tickerItems: [
      "WordPress",
      "Sistemas a Medida",
      "Identidad de Marca",
      "Presencia Digital",
      "Aplicaciones Web",
      "Diseño UX / UI",
    ],
  },

  services: {
    eyebrow: "SERVICIOS",
    headingRegular: "Servicios Digitales que Impulsan",
    headingItalic: "tus Resultados",
    subcopy:
      "Construyo sitios web y plataformas pensadas para representar tu marca y mejorar tu presencia en internet.",
    items: [
      {
        id: "wordpress",
        titleRegular: "Sitios Web",
        titleItalic: "WordPress",
        description:
          "Sitios corporativos y landing pages autogestionables, rápidos y fieles a la identidad de tu marca.",
        icon: "globe",
        previewLabel: "01 / WORDPRESS",
        previewHeading: "Presencia sólida y fácil de administrar",
        previewDetail:
          "Estructura ordenada, diseño adaptable a móviles y optimización de velocidad para que puedas actualizar tu contenido sin fricción.",
        previewAccent: "from-[#2c2a44] via-[#1c1b29] to-[#15141A]",
      },
      {
        id: "sistemas",
        titleRegular: "Sistemas y Apps",
        titleItalic: "a Medida",
        description:
          "Plataformas interactivas, buscadores, calculadoras y herramientas diseñadas para necesidades concretas.",
        icon: "code",
        previewLabel: "02 / SISTEMAS WEB",
        previewHeading: "Software pensado para resolver problemas reales",
        previewDetail:
          "Arquitectura clara, integración con datos externos y experiencias fluidas listas para operar en la nube.",
        previewAccent: "from-[#233242] via-[#19212c] to-[#15141A]",
      },
      {
        id: "marca",
        titleRegular: "Cuidado de",
        titleItalic: "Marca & UX",
        description:
          "Diseño visual coherente que transmite profesionalismo, orden y confianza desde el primer segundo.",
        icon: "layers",
        previewLabel: "03 / MARCA & UX",
        previewHeading: "Estética alineada con la personalidad de tu negocio",
        previewDetail:
          "Jerarquía tipográfica cuidada, navegación intuitiva y foco en que tus visitantes entiendan tu propuesta al instante.",
        previewAccent: "from-[#3a2a3f] via-[#221b28] to-[#15141A]",
      },
      {
        id: "presencia",
        titleRegular: "Presencia",
        titleItalic: "en Internet",
        description:
          "Optimización técnica, estructura SEO y rendimiento para que tus clientes te encuentren y confíen.",
        icon: "sparkles",
        previewLabel: "04 / PRESENCIA DIGITAL",
        previewHeading: "Tu sitio como canal real de crecimiento",
        previewDetail:
          "Buenas prácticas de carga, metadatos claros, formularios efectivos y acompañamiento en la publicación.",
        previewAccent: "from-[#26353a] via-[#192226] to-[#15141A]",
      },
      {
        id: "consultoria",
        titleRegular: "Análisis e",
        titleItalic: "Integraciones",
        description:
          "Evaluación técnica de tu idea para definir alcance, arquitectura y las mejores herramientas para lograrlo.",
        icon: "compass",
        previewLabel: "05 / ANÁLISIS TÉCNICO",
        previewHeading: "Criterio de Analista Programador en cada etapa",
        previewDetail:
          "Traduzco objetivos comerciales en soluciones viables, evitando complejidad innecesaria y cuidando la calidad final.",
        previewAccent: "from-[#322e42] via-[#1e1c28] to-[#15141A]",
      },
    ] as ServiceRow[],
  },

  about: {
    eyebrow: "SOBRE MÍ",
    statementRegular:
      "Soy Analista Programador dedicado a ayudar a marcas y negocios a crecer mediante",
    statementItalic: "criterio técnico, diseño y soluciones a medida.",
    centerEyebrow: "PERFIL PROFESIONAL",
    centerParagraph1:
      "He desarrollado sitios web en WordPress y actualmente construyo sistemas y plataformas web a medida adaptadas a cada cliente.",
    centerParagraph2:
      "Elijo las herramientas más adecuadas para cada desafío, integrando flujos modernos de desarrollo ágil bajo supervisión técnica para cuidar siempre tu marca y la calidad del resultado.",
    leftStats: [
      { value: "100%", label: "Enfoque a la Medida" },
      { value: "WP+", label: "WordPress y Sistemas" },
    ],
    rightStats: [
      { value: "360°", label: "De la Idea a Producción" },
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
    steps: [
      {
        number: "1",
        title: "Descubrir",
        description:
          "Comenzamos entendiendo tu marca, tu público y tus objetivos. Analizo qué necesita realmente tu negocio para definir el mejor enfoque.",
        icon: "globe",
      },
      {
        number: "2",
        title: "Planificar",
        description:
          "Con una visión clara, estructuro la arquitectura del sitio o sistema, las secciones clave y la experiencia de navegación paso a paso.",
        icon: "lightbulb",
      },
      {
        number: "3",
        title: "Diseñar y Construir",
        description:
          "Desarrollo la solución cuidando tu identidad visual, el rendimiento y la claridad en todos los dispositivos, validando avances contigo.",
        icon: "layers",
      },
      {
        number: "4",
        title: "Lanzar y Crecer",
        description:
          "Publico tu proyecto optimizado en internet, listo para recibir clientes y evolucionar con mejoras continuas según tus necesidades.",
        icon: "rocket",
      },
    ] as ProcessStep[],
  },

  contact: {
    headingLine1: "¿Buscas",
    headingLine2: "Colaborar?",
    headingItalic: "Envía un Mensaje",
    subcopy:
      "Cuéntame sobre tu proyecto, sitio en WordPress o sistema a medida. Me encantará conocer tu idea y ayudarte a llevarla a internet.",
    projectTypes: [
      "Sitio Web en WordPress",
      "Sistema o Plataforma Web a Medida",
      "Rediseño y Presencia Digital",
      "Consulta / Otro Proyecto",
    ],
  },
};
