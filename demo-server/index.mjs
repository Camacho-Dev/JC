import express from "express";
import cors from "cors";
import crypto from "node:crypto";

const PORT = Number(process.env.PORT || 3040);

let requests = [];
let users = [];
/** Hilos de chat soporte cliente ↔ representante (demo en memoria). */
let supportThreads = [];
let supportMessages = [];

const defaultSite = {
  heroImages: [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  ],
  nosotrosCover:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
};

let projectClients = [
  { slug: "torre-mirador", client: "Inversiones Horizonte SRL" },
  { slug: "casa-punta-cana", client: "Particular" },
  { slug: "duplex-naco", client: "Familia R." },
  { slug: "oficinas-financiero-remodelacion", client: "Grupo Financiero Beta" },
];

let site = { ...defaultSite, heroImages: [...defaultSite.heroImages] };


function newId() {
  return crypto.randomUUID();
}

/** ID fijo para el usuario demo del portal: si cambia al reiniciar el servidor, la sesión en sessionStorage deja de coincidir y se borra sola. */
const DEMO_PORTAL_USER_ID = "a0000000-0000-4000-8000-000000000001";

function seed() {
  if (requests.length === 0) {
    requests.push({
      id: newId(),
      type: "cotizar",
      status: "pendiente",
      createdAt: Date.now() - 86400000,
      nombre: "Cliente demo",
      email: "cliente@ejemplo.com",
      telefono: "809-000-0000",
      mensaje: "Solicitud de ejemplo para probar el panel.",
      tipoProyecto: "Obra nueva residencial",
      presupuesto: "100k – 250k",
    });
  }
  if (users.length === 0) {
    users.push({
      id: DEMO_PORTAL_USER_ID,
      nombre: "Usuario portal demo",
      email: "portal@jcconstructora.com",
      password: "portal123",
      edad: 35,
      clienteAsociado: "Grupo Financiero Beta",
      createdAt: Date.now() - 172800000,
      lastSeen: Date.now() - 600000,
    });
  }
}

function stats() {
  const pendientes = requests.filter((r) => r.status === "pendiente").length;
  const aceptadas = requests.filter((r) => r.status === "aceptada").length;
  const rechazadas = requests.filter((r) => r.status === "rechazada").length;
  const ONLINE_MS = 3 * 60 * 1000;
  const online = users.filter((u) => Date.now() - u.lastSeen < ONLINE_MS).length;
  const soportePendiente = supportThreads.filter((t) => t.unreadByAdmin).length;
  return {
    totalSolicitudes: requests.length,
    pendientes,
    aceptadas,
    rechazadas,
    totalUsuarios: users.length,
    usuariosOnline: online,
    soportePendiente,
    totalHilosSoporte: supportThreads.length,
  };
}

function findSupportThread(id) {
  return supportThreads.find((t) => t.id === id);
}

function supportLastMessage(threadId) {
  const list = supportMessages.filter((m) => m.threadId === threadId);
  if (list.length === 0) return null;
  return list.reduce((a, b) => (a.createdAt >= b.createdAt ? a : b));
}

function pushSupportMessage(threadId, from, body) {
  const row = {
    id: newId(),
    threadId,
    from,
    body: String(body ?? "").trim(),
    createdAt: Date.now(),
  };
  if (!row.body) return null;
  supportMessages.push(row);
  const t = findSupportThread(threadId);
  if (t) {
    t.updatedAt = row.createdAt;
    if (from === "client") t.unreadByAdmin = true;
    if (from === "admin") t.unreadByClient = true;
  }
  return row;
}

function stripUser(u) {
  const { password: _p, ...rest } = u;
  return rest;
}

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/requests", (_req, res) => {
  seed();
  res.json(requests);
});

app.post("/api/requests", (req, res) => {
  seed();
  const body = req.body || {};
  const row = {
    id: newId(),
    type: body.type,
    status: body.status ?? "pendiente",
    createdAt: Date.now(),
    nombre: String(body.nombre ?? ""),
    email: String(body.email ?? ""),
    telefono: body.telefono || undefined,
    mensaje: String(body.mensaje ?? ""),
    tipoProyecto: body.tipoProyecto || undefined,
    presupuesto: body.presupuesto || undefined,
    servicio: body.servicio || undefined,
    meta: body.meta || undefined,
  };
  requests.unshift(row);
  res.status(201).json(row);
});

app.patch("/api/requests/:id", (req, res) => {
  const { status } = req.body || {};
  const id = req.params.id;
  const idx = requests.findIndex((r) => r.id === id);
  if (idx === -1) return res.status(404).json({ error: "not found" });
  if (!["pendiente", "aceptada", "rechazada"].includes(status)) {
    return res.status(400).json({ error: "invalid status" });
  }
  requests[idx] = { ...requests[idx], status };
  res.json(requests[idx]);
});

app.get("/api/users", (_req, res) => {
  seed();
  res.json(users.map(stripUser));
});

app.get("/api/users/:id", (req, res) => {
  seed();
  const u = users.find((x) => x.id === req.params.id);
  if (!u) return res.status(404).json({ error: "not found" });
  res.json(stripUser(u));
});

app.post("/api/users", (req, res) => {
  seed();
  const { nombre, email, password, edad } = req.body || {};
  if (!nombre || !email || !password) return res.status(400).json({ ok: false, error: "Faltan datos." });
  const edadNum = Number(edad);
  if (!Number.isFinite(edadNum) || edadNum < 18 || edadNum > 120) {
    return res.status(400).json({ ok: false, error: "Indica una edad válida (18 a 120 años)." });
  }
  if (users.some((x) => x.email.toLowerCase() === String(email).toLowerCase())) {
    return res.status(409).json({ ok: false, error: "El correo ya está registrado." });
  }
  const row = {
    id: newId(),
    nombre: String(nombre),
    email: String(email),
    password: String(password),
    edad: Math.round(edadNum),
    clienteAsociado: null,
    createdAt: Date.now(),
    lastSeen: Date.now(),
  };
  users.push(row);
  res.status(201).json({ ok: true, user: stripUser(row) });
});

app.post("/api/auth/portal", (req, res) => {
  seed();
  const emailNorm = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  const passwordRaw = String(req.body?.password ?? "").trim();
  const u = users.find((x) => x.email.trim().toLowerCase() === emailNorm);
  if (!u || u.password !== passwordRaw) return res.status(401).json({ error: "Credenciales inválidas." });
  u.lastSeen = Date.now();
  res.json({ user: stripUser(u) });
});

app.patch("/api/users/:id/seen", (req, res) => {
  const id = req.params.id;
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ error: "not found" });
  users[idx] = { ...users[idx], lastSeen: Date.now() };
  res.json(stripUser(users[idx]));
});

app.patch("/api/users/:id", (req, res) => {
  seed();
  const id = req.params.id;
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ error: "not found" });
  const { clienteAsociado } = req.body || {};
  if (clienteAsociado !== undefined) {
    const v = clienteAsociado === null ? null : String(clienteAsociado).trim() || null;
    users[idx] = { ...users[idx], clienteAsociado: v };
  }
  res.json(stripUser(users[idx]));
});

app.get("/api/project-clients", (_req, res) => {
  seed();
  res.json(projectClients);
});

app.patch("/api/project-clients/:slug", (req, res) => {
  seed();
  const slug = String(req.params.slug || "");
  const client = String(req.body?.client ?? "").trim();
  if (!slug) return res.status(400).json({ error: "slug" });
  if (!client) return res.status(400).json({ error: "client required" });
  const i = projectClients.findIndex((p) => p.slug === slug);
  if (i === -1) projectClients.push({ slug, client });
  else projectClients[i] = { slug, client };
  res.json(projectClients);
});

app.get("/api/stats", (_req, res) => {
  seed();
  res.json(stats());
});

/* ——— Soporte en vivo (cliente ↔ representante, demo) ——— */

app.get("/api/support/admin/threads", (_req, res) => {
  seed();
  const rows = [...supportThreads].sort((a, b) => b.updatedAt - a.updatedAt);
  res.json(
    rows.map((t) => {
      const last = supportLastMessage(t.id);
      return {
        id: t.id,
        createdAt: t.createdAt,
        updatedAt: t.updatedAt,
        nombre: t.nombre,
        email: t.email,
        userId: t.userId,
        unreadByAdmin: t.unreadByAdmin,
        lastFrom: last?.from ?? null,
        lastPreview: last ? (last.body.length > 120 ? `${last.body.slice(0, 120)}…` : last.body) : "",
      };
    }),
  );
});

app.post("/api/support/threads", (req, res) => {
  seed();
  const body = req.body || {};
  const nombre = String(body.nombre ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const mensaje = String(body.mensaje ?? "").trim();
  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: "nombre, email y mensaje son obligatorios." });
  }
  const userId = body.userId ? String(body.userId).trim() : null;
  const thread = {
    id: newId(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    nombre,
    email,
    userId: userId || null,
    clientToken: crypto.randomBytes(20).toString("hex"),
    unreadByAdmin: true,
    unreadByClient: false,
  };
  supportThreads.unshift(thread);
  pushSupportMessage(thread.id, "client", mensaje);
  res.status(201).json({
    id: thread.id,
    token: thread.clientToken,
    nombre: thread.nombre,
    email: thread.email,
  });
});

app.get("/api/support/client/threads/:id/messages", (req, res) => {
  seed();
  const token = String(req.query.token ?? "").trim();
  const t = findSupportThread(req.params.id);
  if (!t || !token || t.clientToken !== token) return res.status(404).json({ error: "not found" });
  const list = supportMessages
    .filter((m) => m.threadId === t.id)
    .slice()
    .sort((a, b) => a.createdAt - b.createdAt);
  res.json({ thread: { id: t.id, nombre: t.nombre }, messages: list });
});

app.post("/api/support/client/threads/:id/messages", (req, res) => {
  seed();
  const token = String(req.body?.token ?? "").trim();
  const text = String(req.body?.body ?? "").trim();
  const t = findSupportThread(req.params.id);
  if (!t || !token || t.clientToken !== token) return res.status(404).json({ error: "not found" });
  if (!text) return res.status(400).json({ error: "mensaje vacío" });
  const row = pushSupportMessage(t.id, "client", text);
  res.status(201).json(row);
});

app.get("/api/support/admin/threads/:id/messages", (req, res) => {
  seed();
  const t = findSupportThread(req.params.id);
  if (!t) return res.status(404).json({ error: "not found" });
  const list = supportMessages
    .filter((m) => m.threadId === t.id)
    .slice()
    .sort((a, b) => a.createdAt - b.createdAt);
  res.json({ thread: { id: t.id, nombre: t.nombre, email: t.email, userId: t.userId, unreadByAdmin: t.unreadByAdmin }, messages: list });
});

app.post("/api/support/admin/threads/:id/messages", (req, res) => {
  seed();
  const t = findSupportThread(req.params.id);
  if (!t) return res.status(404).json({ error: "not found" });
  const text = String(req.body?.body ?? "").trim();
  if (!text) return res.status(400).json({ error: "mensaje vacío" });
  const row = pushSupportMessage(t.id, "admin", text);
  if (t) t.unreadByAdmin = false;
  res.status(201).json(row);
});

app.patch("/api/support/admin/threads/:id/read", (req, res) => {
  seed();
  const t = findSupportThread(req.params.id);
  if (!t) return res.status(404).json({ error: "not found" });
  t.unreadByAdmin = false;
  t.updatedAt = Date.now();
  res.json({ ok: true, id: t.id });
});

app.get("/api/site", (_req, res) => {
  seed();
  res.json(site);
});

app.patch("/api/site", (req, res) => {
  seed();
  const body = req.body || {};
  if (Array.isArray(body.heroImages)) {
    const urls = body.heroImages
      .map((x) => String(x || "").trim())
      .filter((u) => /^https?:\/\//i.test(u));
    if (urls.length >= 1 && urls.length <= 6) {
      site = { ...site, heroImages: urls };
    }
  }
  if (typeof body.nosotrosCover === "string") {
    const u = body.nosotrosCover.trim();
    if (/^https?:\/\//i.test(u)) site = { ...site, nosotrosCover: u };
  }
  res.json(site);
});

seed();

const listenLan = process.argv.includes("--lan");
/** En Railway/Render PORT viene del host; hay que escuchar en 0.0.0.0, no solo localhost. */
const LISTEN_HOST =
  process.env.LISTEN_HOST ||
  (process.env.PORT ? "0.0.0.0" : listenLan ? "0.0.0.0" : "127.0.0.1");

app.listen(PORT, LISTEN_HOST, () => {
  console.log(`JC demo API en http://127.0.0.1:${PORT}`);
  if (LISTEN_HOST === "0.0.0.0") {
    console.log(`  También en la red: http://<IP_DE_ESTA_PC>:${PORT} (mismo puerto ${PORT}).`);
  }
});
