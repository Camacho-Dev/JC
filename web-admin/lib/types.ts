export type RequestStatus = "pendiente" | "aceptada" | "rechazada";

export type ClientRequest = {
  id: string;
  type: "cotizar" | "contacto" | "servicio";
  status: RequestStatus;
  createdAt: number;
  nombre: string;
  email: string;
  telefono?: string;
  mensaje: string;
  tipoProyecto?: string;
  presupuesto?: string;
  servicio?: string;
  meta?: string;
};

export type PortalUser = {
  id: string;
  nombre: string;
  email: string;
  password: string;
  edad?: number;
  clienteAsociado?: string | null;
  createdAt: number;
  lastSeen: number;
};

export type PortalUserPublic = Omit<PortalUser, "password">;

export type Stats = {
  totalSolicitudes: number;
  pendientes: number;
  aceptadas: number;
  rechazadas: number;
  totalUsuarios: number;
  usuariosOnline: number;
  /** Hilos con mensaje de cliente sin marcar leído por representante (notificación consola). */
  soportePendiente: number;
  totalHilosSoporte: number;
};

export type SiteContent = {
  heroImages: string[];
  nosotrosCover: string;
};

export type ProjectClientRow = { slug: string; client: string };

export type SupportThreadListItem = {
  id: string;
  createdAt: number;
  updatedAt: number;
  nombre: string;
  email: string;
  userId: string | null;
  unreadByAdmin: boolean;
  lastFrom: "client" | "admin" | null;
  lastPreview: string;
};

export type SupportMessage = {
  id: string;
  threadId: string;
  from: "client" | "admin";
  body: string;
  createdAt: number;
};
