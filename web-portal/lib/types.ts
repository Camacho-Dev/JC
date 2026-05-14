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

export type PortalUserPublic = {
  id: string;
  nombre: string;
  email: string;
  edad?: number;
  createdAt: number;
  lastSeen: number;
};
