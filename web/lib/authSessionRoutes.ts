const PUBLIC_EXACT = new Set(["/privacidad", "/cookies"]);

/**
 * Rutas que exigen sesión: overlay antes de ir a login/registro.
 * El inicio público con toda la info sigue en `/` (fuera de este grupo).
 */
const SESSION_EXACT = new Set([
  "/inicio",
  "/nosotros",
  "/proyectos",
  "/servicios",
  "/blog",
  "/testimonios",
  "/faq",
  "/aliados",
  "/cotizar",
  "/contacto",
]);

const SESSION_PREFIXES = ["/proyecto/", "/servicios/", "/blog/"];

export function pathRequiresSession(pathname: string | null): boolean {
  if (!pathname) return false;
  if (PUBLIC_EXACT.has(pathname)) return false;
  if (SESSION_EXACT.has(pathname)) return true;
  return SESSION_PREFIXES.some((p) => pathname.startsWith(p));
}

export type SessionGateCopy = {
  title: string;
  body: string;
  /** Línea superior en mayúsculas (contexto de la sección). */
  eyebrow?: string;
};

export function sessionGateCopy(pathname: string): SessionGateCopy {
  if (pathname === "/cotizar") {
    return {
      eyebrow: "Solicitudes formales",
      title: "Cotización para clientes registrados",
      body: "Para enviar una solicitud de cotización necesitas iniciar sesión. Así el equipo vincula tu proyecto a tu cuenta y hace seguimiento con trazabilidad.",
    };
  }
  if (pathname === "/contacto") {
    return {
      eyebrow: "Canal directo",
      title: "Contacto con identificación",
      body: "El formulario de contacto está disponible para usuarios con sesión. Si aún no tienes cuenta, regístrate en un minuto o escríbenos desde el inicio público por WhatsApp.",
    };
  }
  if (pathname === "/inicio") {
    return {
      eyebrow: "Panel cliente",
      title: "Tu espacio JC",
      body: "Esta sección es el panel de clientes. Inicia sesión o crea una cuenta para ver accesos personalizados y seguimiento.",
    };
  }
  if (pathname.startsWith("/proyecto/") || pathname === "/proyectos") {
    return {
      eyebrow: "Portafolio de obra",
      title: "Acceso al portafolio con tu cuenta",
      body: "Las fichas técnicas, galerías y estado de obra se muestran a clientes identificados para ofrecerte una experiencia ordenada y seguimiento alineado a tu perfil. Iniciá sesión o registrate gratis; al entrar volverás a esta misma vista.",
    };
  }
  if (pathname.startsWith("/servicios")) {
    return {
      eyebrow: "Construcción y obra",
      title: "Servicios con acceso a cuenta",
      body: "El detalle de procesos, plazos y preguntas frecuentes por línea de negocio está reservado a cuentas registradas. Creá tu acceso en minutos o iniciá sesión para continuar.",
    };
  }
  if (pathname.startsWith("/blog")) {
    return {
      eyebrow: "Contenido técnico",
      title: "Blog para la comunidad JC",
      body: "Los artículos y guías se muestran a usuarios con sesión para integrar la experiencia con tu perfil. Entrá o registrate para leer el contenido.",
    };
  }
  if (pathname === "/nosotros") {
    return {
      eyebrow: "Quiénes somos",
      title: "Sobre nosotros",
      body: "La información ampliada del equipo e historia está en el área de clientes. Iniciá sesión o registrate para ver esta sección.",
    };
  }
  if (pathname === "/testimonios") {
    return {
      eyebrow: "Referencias",
      title: "Testimonios",
      body: "Accedé con tu cuenta para ver opiniones y casos detallados de clientes.",
    };
  }
  if (pathname === "/faq") {
    return {
      eyebrow: "Soporte",
      title: "Preguntas frecuentes",
      body: "El listado completo de FAQ está disponible para usuarios registrados.",
    };
  }
  if (pathname === "/aliados") {
    return {
      eyebrow: "Red de trabajo",
      title: "Aliados y clientes",
      body: "Esta sección requiere sesión para alinear el contenido con tu perfil de cliente cuando aplique.",
    };
  }
  return {
    eyebrow: "Área JC",
    title: "Sesión requerida",
    body: "Debés iniciar sesión o crear una cuenta para acceder a esta parte del sitio. Tras entrar volverás a la misma página.",
  };
}
