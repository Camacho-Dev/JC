import { jcApiUrl } from "@/lib/publicUrls";

export type RequestStatus = "pendiente" | "aceptada" | "rechazada";

export type ClientRequestPayload = {
  type: "cotizar" | "contacto" | "servicio";
  nombre: string;
  email: string;
  telefono?: string;
  mensaje: string;
  tipoProyecto?: string;
  presupuesto?: string;
  servicio?: string;
  meta?: string;
  status?: RequestStatus;
};

export async function createRequest(data: ClientRequestPayload): Promise<void> {
  const res = await fetch(`${jcApiUrl()}/api/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error("No se pudo enviar la solicitud. ¿Está corriendo demo-server (puerto 3040)?");
  }
}
