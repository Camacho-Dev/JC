export type ServiceSlug =
  | "construccion-residencial"
  | "construccion-comercial"
  | "remodelaciones"
  | "arquitectura"
  | "ingenieria"
  | "supervision"
  | "instalaciones-electricas"
  | "diseno-interior"
  | "carpinteria";

export type ProjectCategory = "casas" | "edificios" | "oficinas" | "remodelaciones";

export type ProjectStatus = "entregado" | "en-obra" | "planificacion";

export const heroImages = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
];

export const services: {
  slug: ServiceSlug;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  relatedProjectSlugs: string[];
  process: string[];
  estimatedWeeks: string;
  faq: { q: string; a: string }[];
  image: string;
}[] = [
  {
    slug: "construccion-residencial",
    title: "Construcción residencial",
    short: "Viviendas unifamiliares y multifamiliares llave en mano.",
    description:
      "Ejecutamos obra nueva desde cimentación hasta acabados, con cronograma maestro, control de costos y residente de obra dedicado.",
    benefits: [
      "Cronograma por hitos y reportes fotográficos",
      "Red de proveedores homologados",
      "Garantías por partida y manual de mantenimiento",
    ],
    relatedProjectSlugs: ["casa-punta-cana", "duplex-naco"],
    process: [
      "Levantamiento y compatibilidad normativa",
      "Presupuesto desglosado y plan de compras",
      "Ejecución con bitácora digital",
      "Entrega con checklist y capacitación",
    ],
    estimatedWeeks: "16–52 semanas según metraje",
    faq: [
      { q: "¿Incluyen permisos?", a: "Apoyamos expediente y gestión con su arquitecto titular." },
      { q: "¿Trabajan por fases?", a: "Sí: estructura, instalaciones y acabados con pagos alineados a hitos." },
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  },
  {
    slug: "construccion-comercial",
    title: "Construcción comercial",
    short: "Locales, oficinas y espacios de servicio con operación coordinada.",
    description:
      "Coordinamos obra en horarios exigentes, logística de materiales y seguridad industrial liviana.",
    benefits: ["Plan de ocupación y cortafuegos", "MEP integrado", "Entrega parcial por niveles"],
    relatedProjectSlugs: ["oficinas-financiero-remodelacion"],
    process: ["Diagnóstico operativo", "Diseño de obra y logística", "Ejecución con ventanas de trabajo", "Puesta en marcha"],
    estimatedWeeks: "12–40 semanas",
    faq: [{ q: "¿Obra con local abierto?", a: "Evaluamos fases nocturnas o fines de semana según el caso." }],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  },
  {
    slug: "remodelaciones",
    title: "Remodelaciones",
    short: "Ampliaciones, redistribución y renovación de fachadas.",
    description:
      "Intervenciones en ocupación cuando es viable, con protección de áreas habitables y control de polvo y ruido.",
    benefits: ["Ingeniería de valor para optimizar costo", "Impermeabilización y eficiencia energética", "Acabados premium"],
    relatedProjectSlugs: ["oficinas-financiero-remodelacion", "duplex-naco"],
    process: ["Inventario y diagnóstico", "Propuesta técnica", "Obra con hitos semanales", "Entrega y garantía"],
    estimatedWeeks: "6–24 semanas",
    faq: [{ q: "¿Viven en la casa durante la obra?", a: "Definimos zonas seguras y fases para minimizar molestias." }],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  },
  {
    slug: "arquitectura",
    title: "Arquitectura",
    short: "Concepto, anteproyecto y desarrollo ejecutivo coordinado con ingeniería.",
    description:
      "Trabajamos con despachos aliados o su arquitecto para traducir diseño en planos ejecutables y presupuesto realista.",
    benefits: ["Coordinación BIM-ready bajo demanda", "Especificaciones de acabados", "Renders y volumetrías"],
    relatedProjectSlugs: ["torre-mirador", "casa-punta-cana"],
    process: ["Brief y benchmark", "Propuesta volumétrica", "Ejecutivo y licencias", "Acompañamiento en obra"],
    estimatedWeeks: "8–20 semanas de proyecto",
    faq: [{ q: "¿Elaboran planos desde cero?", a: "Sí, o tomamos su diseño y lo llevamos a ejecutivo de obra." }],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  },
  {
    slug: "ingenieria",
    title: "Ingeniería",
    short: "Estructural, geotécnico y especialidades para obra segura.",
    description:
      "Cálculo de estructuras, detalles de armado, muros de contención y soluciones de cimentación según suelo.",
    benefits: ["Optimización de acero y hormigón", "Memorias de cálculo", "Visitas de inspección"],
    relatedProjectSlugs: ["torre-mirador"],
    process: ["Estudio de predio", "Modelo estructural", "Planos de taller", "Seguimiento de vaciados"],
    estimatedWeeks: "4–16 semanas",
    faq: [{ q: "¿Firman como ingenieros?", a: "Coordinamos con colegiados según normativa local." }],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80",
  },
  {
    slug: "supervision",
    title: "Supervisión de obra",
    short: "Control de calidad, seguridad y avance frente al cronograma.",
    description:
      "Residente técnico, reuniones semanales, actas y control de subcontratos para que la obra cumpla estándar.",
    benefits: ["Bitácora digital compartida", "Checklist por etapa", "Gestión de no conformidades"],
    relatedProjectSlugs: ["torre-mirador", "casa-punta-cana"],
    process: ["Plan de supervisión", "Inspecciones programadas", "Reporte ejecutivo", "Cierre de punch list"],
    estimatedWeeks: "Toda la duración de obra",
    faq: [{ q: "¿Solo supervisión sin ejecutar?", a: "Sí, podemos auditar obra de terceros." }],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
  },
  {
    slug: "instalaciones-electricas",
    title: "Instalaciones eléctricas",
    short: "Tableros, iluminación, datos y respaldo energético.",
    description:
      "Diseño y ejecución conforme a carga, eficiencia y crecimiento futuro; pruebas de aislamiento y entrega as-built.",
    benefits: ["Balance de cargas", "Iluminación arquitectónica", "Preparación para solar"],
    relatedProjectSlugs: ["duplex-naco"],
    process: ["Levantamiento de cargas", "Ingeniería de detalle", "Ejecución certificada", "Pruebas y entrega"],
    estimatedWeeks: "3–12 semanas según complejidad",
    faq: [{ q: "¿Incluyen datos y CCTV?", a: "Sí, canalizaciones y racks según especificación." }],
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=80",
  },
  {
    slug: "diseno-interior",
    title: "Diseño interior",
    short: "Moodboard, especificación y dirección de obra de acabados.",
    description:
      "Selección de materiales, mobiliario fijo, iluminación y coordinación con albañilería fina y carpintería.",
    benefits: ["Libro de acabados digital", "Visitas a proveedores", "Control de muestras"],
    relatedProjectSlugs: ["casa-punta-cana", "oficinas-financiero-remodelacion"],
    process: ["Concepto y paleta", "Planos de mobiliario", "Compras y órdenes", "Dirección en obra"],
    estimatedWeeks: "8–24 semanas",
    faq: [{ q: "¿Compran mobiliario suelto?", a: "Podemos integrar logística y montaje con aliados." }],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
  },
  {
    slug: "carpinteria",
    title: "Carpintería y mobiliario a medida",
    short: "Cocinas, closets, puertas, escaleras y detalles en madera, MDF y melamina con instalación en obra.",
    description:
      "Taller propio y aliados certificados para piezas bajo medida, herrajes de calidad y terminaciones alineadas al libro de acabados del proyecto.",
    benefits: [
      "Mediciones en sitio y planos de taller",
      "Muestras de vetas y lacados antes de fabricar",
      "Montaje coordinado con albañilería fina e instalaciones",
    ],
    relatedProjectSlugs: ["duplex-naco", "casa-punta-cana"],
    process: ["Levantamiento y boceto", "Planos de despiece y aprobación", "Fabricación e impermeabilización", "Montaje y ajuste final"],
    estimatedWeeks: "4–16 semanas según volumen",
    faq: [
      { q: "¿Solo carpintería sin obra gruesa?", a: "Sí: podemos fabricar e instalar en vivienda u oficina ya terminada." },
      { q: "¿Materiales?", a: "Trabajamos madera maciza, MDF hidrófugo, melamina y combinaciones según presupuesto." },
    ],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
  },
];

export const projects: {
  slug: string;
  name: string;
  location: string;
  client: string;
  duration: string;
  services: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  excerpt: string;
  description: string;
  gallery: string[];
  videoDrone?: string;
  before?: string;
  after?: string;
}[] = [
  {
    slug: "torre-mirador",
    name: "Torre Mirador",
    location: "Santo Domingo, DN",
    client: "Inversiones Horizonte SRL",
    duration: "22 meses",
    services: ["Ingeniería", "Construcción comercial", "Supervisión"],
    category: "edificios",
    status: "en-obra",
    excerpt: "Torre mixta con estacionamiento y niveles comerciales.",
    description:
      "Estructura de hormigón armado, fachada cortina y eficiencia energética en iluminación. Avance estructural al 78 % con instalaciones verticales en curso.",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80",
    ],
    before: "https://images.unsplash.com/photo-1590674899484-d5640e57abe2?w=800&q=80",
    after: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    slug: "casa-punta-cana",
    name: "Casa Punta Cana",
    location: "Punta Cana, RD",
    client: "Particular",
    duration: "14 meses",
    services: ["Arquitectura", "Construcción residencial", "Diseño interior"],
    category: "casas",
    status: "entregado",
    excerpt: "Vivienda unifamiliar de dos niveles con terraza y piscina.",
    description:
      "Volúmenes contemporáneos, carpintería oculta y domótica básica. Entrega con certificados de pruebas hidráulicas y eléctricas.",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
  },
  {
    slug: "duplex-naco",
    name: "Dúplex Naco",
    location: "Naco, DN",
    client: "Familia R.",
    duration: "11 meses",
    services: ["Construcción residencial", "Instalaciones eléctricas"],
    category: "casas",
    status: "entregado",
    excerpt: "Dos unidades espejo con fachada ventilada.",
    description: "Cimentación profunda por estrato, acabados importados y eficiencia en climatización split.",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
  },
  {
    slug: "oficinas-financiero-remodelacion",
    name: "Piso corporativo financiero",
    location: "Piantini, DN",
    client: "Grupo Financiero Beta",
    duration: "5 meses",
    services: ["Remodelaciones", "Diseño interior", "Instalaciones eléctricas"],
    category: "oficinas",
    status: "entregado",
    excerpt: "Remodelación integral en ocupación parcial.",
    description: "Nuevos cielos rasos acústicos, salas híbridas y cableado categoría 6A con certificación de pruebas.",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    ],
    before: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    after: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
];

export const blogPosts: {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  tag: string;
}[] = [
  {
    slug: "como-construir-una-casa",
    title: "Cómo planificar la construcción de una casa",
    date: "2026-04-02",
    excerpt: "Fases, permisos y presupuesto realista antes de romper tierra.",
    body: "Un buen arranque define el resto del proyecto: levantamiento topográfico, estudio de suelos, anteproyecto alineado a normativa y un presupuesto por capítulos con contingencia del 8–12 %.",
    tag: "Guías",
  },
  {
    slug: "costos-construccion",
    title: "Qué mueve el costo por metro cuadrado",
    date: "2026-03-18",
    excerpt: "Estructura, acabados y MEP: cómo priorizar inversión.",
    body: "La estructura y la envolvente suelen concentrar gran parte del presupuesto inicial; los acabados importados y la domótica pueden escalonar según flujo de caja.",
    tag: "Costos",
  },
  {
    slug: "tendencias-fachadas",
    title: "Tendencias en fachadas 2026",
    date: "2026-02-10",
    excerpt: "Texturas, ventilación y sombreado en climas cálidos.",
    body: "Combinar morteros texturizados con celosías metálicas mejora el confort y reduce carga térmica sobre el vidrio.",
    tag: "Tendencias",
  },
];

export const testimonials = [
  {
    name: "María Elena V.",
    role: "Propietaria, Casa Punta Cana",
    quote: "Cronograma claro y comunicación directa con residente. La entrega superó lo acordado en acabados.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
  },
  {
    name: "Carlos M.",
    role: "Director de operaciones, Grupo Financiero Beta",
    quote: "Ejecutaron remodelación en horario corporativo con mínima interrupción. Reportes semanales impecables.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    name: "Inversiones Horizonte",
    role: "Cliente, Torre Mirador",
    quote: "Supervisión técnica alineada con nuestro PM externo; decisiones documentadas.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
  },
];

export const partners = [
  "Cemento Vega",
  "Acero del Caribe",
  "Hidraulica RD",
  "Lumina Electric",
  "ArquiCAD Studio",
  "Seguros Patria",
];

export const faqExtended = [
  { q: "¿Cuánto tarda una construcción?", a: "Depende de metraje y complejidad; una vivienda mediana suele llevar 12–18 meses de obra gruesa a fina." },
  { q: "¿Trabajan en todo el país?", a: "Sí, con logística regional y residente en sitio o visitas rotativas según distancia." },
  { q: "¿Cómo cotizan?", a: "Presupuesto por capítulos alineado a planos; hitos de pago ligados a avance físico verificable." },
  { q: "¿Aceptan planos de terceros?", a: "Sí; revisamos ejecutabilidad, cantidades y riesgos antes de comprometer plazo." },
  { q: "¿Ofrecen garantía?", a: "Garantías por partida según contrato y fabricante; entregamos manual de operación." },
];

export const company = {
  summary:
    "JC Constructora integra diseño, ingeniería y ejecución para proyectos residenciales y comerciales, con foco en plazos, transparencia y acabados de alto nivel.",
  history:
    "Lo que hoy es JC nació en el taller: Juan empezó como carpintero y fue sumando obra, estudio y responsabilidad de sitio hasta liderar proyectos completos. Carolina ordenó la parte comercial y la confianza del cliente. Juntos fueron creciendo con obras residenciales y comerciales, equipos propios y una red de especialistas que comparten su ritmo de trabajo.",
  /** Historia de marca: iniciales J y C, fundadores. */
  founders: {
    eyebrow: "J y C",
    title: "Las siglas llevan nombre propio",
    lead:
      "La J es de Juan y la C de Carolina: dos esposos emprendedores que hacen el trabajo con eficacia y rapidez, sin perder el trato cercano.",
    paragraphs: [
      "Juan comenzó como carpintero en un oficio humilde; ahí aprendió a medir dos veces, a cuidar el detalle y a responder con hechos. Con el tiempo se formó y se tituló: hoy es maestro constructor e ingeniero, y lleva la dirección técnica con la misma mano en la obra que cuando solo tenía el banco y la sierra.",
      "Carolina impulsa la casa por dentro: presupuestos transparentes, coordinación con proveedores y el vínculo con quien confía en ellos. Su mirada complementa la de Juan para que lo prometido en papel se cumpla en cimentación, muros y acabados.",
      "Las iniciales en el logo son el recuerdo de ese arranque en familia: cada proyecto que firmamos como JC lleva ese mismo compromiso —claro, veloz y hecho con rigor.",
    ],
    /** Cita breve para el bloque lateral en la home. */
    homeAside: "Cada firma JC recuerda el taller donde empezó todo: trabajo claro, veloz y con rigor de oficio.",
  },
  mission: "Construir con rigor técnico y trato humano, entregando espacios seguros y eficientes.",
  vision: "Ser referencia regional en construcción integral con procesos digitales y sostenibles.",
  values: ["Integridad", "Seguridad primero", "Mejora continua", "Respeto al cliente y al entorno"],
  team: [
    { name: "Ing. Juan", role: "Co-fundador, maestro constructor e ingeniería", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
    { name: "Carolina", role: "Co-fundadora, operaciones y experiencia cliente", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
    { name: "Ing. Miguel S.", role: "Residente senior", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  ],
  certifications: ["ISO 45001 (mindset documentado)", "Capacitación en BIM 4D", "Alianzas con laboratorios de materiales"],
};

export const WHATSAPP = "https://wa.me/18000000000?text=Hola%20JC%20Constructora";
export const CONTACT = {
  phone: "+1 (809) 000-0000",
  email: "contacto@jcconstructora.com",
  address: "Av. Principal 123, Santo Domingo, República Dominicana",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215331489!2d-69.9312!3d18.4861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI5JzEwLjAiTiA2OcKwNTUnNTIuMyJX!5e0!3m2!1ses!2sdo!4v1",
};

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
