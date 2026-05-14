"use client";

import { useId } from "react";
import type { Stats } from "@/lib/types";

type KpiProps = { stats: Stats };

const kpiConfig = [
  {
    key: "total" as const,
    label: "Solicitudes totales",
    hint: "Registro acumulado en API demo",
    accent: "from-slate-600 to-slate-800",
    ring: "ring-slate-700/15",
  },
  {
    key: "pendientes" as const,
    label: "Pendientes de revisión",
    hint: "Requieren acción del equipo",
    accent: "from-amber-600 to-orange-500",
    ring: "ring-amber-500/20",
  },
  {
    key: "aceptadas" as const,
    label: "Aceptadas",
    hint: "Cerradas favorablemente",
    accent: "from-emerald-600 to-teal-500",
    ring: "ring-emerald-500/20",
  },
  {
    key: "usuarios" as const,
    label: "Usuarios portal (en línea / total)",
    hint: "Actividad reciente en portal",
    accent: "from-sky-600 to-indigo-600",
    ring: "ring-sky-500/20",
  },
];

function kpiValue(stats: Stats, key: (typeof kpiConfig)[number]["key"]): string {
  if (key === "total") return String(stats.totalSolicitudes);
  if (key === "pendientes") return String(stats.pendientes);
  if (key === "aceptadas") return String(stats.aceptadas);
  return `${stats.usuariosOnline} / ${stats.totalUsuarios}`;
}

export function DashboardKpiCards({ stats }: KpiProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiConfig.map((c) => (
        <article
          key={c.key}
          className={`relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-admin-card ring-1 ${c.ring} transition hover:border-slate-300/90 hover:shadow-lg`}
        >
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${c.accent}`}
            aria-hidden
          />
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">{c.label}</p>
          <p className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-[2.35rem]">
            {kpiValue(stats, c.key)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">{c.hint}</p>
          <div
            className={`pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-[0.07] ${c.accent}`}
            aria-hidden
          />
        </article>
      ))}
    </div>
  );
}

type FlowProps = { stats: Stats };

export function RequestFlowChart({ stats }: FlowProps) {
  const uid = useId().replace(/:/g, "");
  const pend = stats.pendientes;
  const acep = stats.aceptadas;
  const rech = stats.rechazadas;
  const maxVal = Math.max(pend, acep, rech, 1);
  const sum = pend + acep + rech;

  const W = 640;
  const H = 268;
  const pad = { l: 48, r: 20, t: 32, b: 52 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const baseY = pad.t + ih;

  const tickSteps = 4;
  const guides = Array.from({ length: tickSteps + 1 }, (_, i) => {
    const t = i / tickSteps;
    const y = pad.t + ih * (1 - t);
    const val = Math.round(maxVal * t);
    return { y, val, i };
  });

  const bars = [
    { label: "Pendientes", short: "Pend.", v: pend, grad: `${uid}-gPend`, stroke: "#c2410c" },
    { label: "Aceptadas", short: "Acep.", v: acep, grad: `${uid}-gAcep`, stroke: "#047857" },
    { label: "Rechazadas", short: "Rech.", v: rech, grad: `${uid}-gRech`, stroke: "#be123c" },
  ];

  const slot = iw / bars.length;
  const bw = Math.min(76, slot * 0.5);
  const barX = (i: number) => pad.l + i * slot + (slot - bw) / 2;
  const barH = (v: number) => {
    if (v <= 0) return 0;
    return Math.max((v / maxVal) * ih, ih * 0.08);
  };
  const barY = (v: number) => baseY - barH(v);

  const pct = (n: number) => (sum <= 0 ? 0 : Math.round((n / sum) * 100));

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-admin-card ring-1 ring-slate-900/[0.03]">
      <div className="border-b border-slate-100 px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Flujo de solicitudes</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Barras agrupadas · escala lineal 0 — <span className="font-semibold tabular-nums text-slate-800">{maxVal}</span>
            </p>
          </div>
          {sum > 0 ? (
            <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
              <span className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 font-medium tabular-nums shadow-sm">
                Pend. <strong className="text-amber-800">{pct(pend)}%</strong>
              </span>
              <span className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 font-medium tabular-nums shadow-sm">
                Acep. <strong className="text-emerald-800">{pct(acep)}%</strong>
              </span>
              <span className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 font-medium tabular-nums shadow-sm">
                Rech. <strong className="text-rose-800">{pct(rech)}%</strong>
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="px-4 pb-6 pt-3 sm:px-6">
        <div className="relative w-full overflow-hidden rounded-xl border border-slate-100 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_45%)]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full min-h-[210px] max-h-[290px]"
            role="img"
            aria-label={`Barras: pendientes ${pend}, aceptadas ${acep}, rechazadas ${rech}. Máximo del eje ${maxVal}.`}
          >
            <defs>
              <linearGradient id={`${uid}-gPend`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#c2410c" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <linearGradient id={`${uid}-gAcep`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#047857" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
              <linearGradient id={`${uid}-gRech`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#9f1239" />
                <stop offset="100%" stopColor="#fda4af" />
              </linearGradient>
            </defs>

            {guides.map(({ y, val, i }) => {
              const isAxis = i === 0;
              return (
                <g key={i}>
                  {!isAxis ? (
                    <line
                      x1={pad.l}
                      y1={y}
                      x2={W - pad.r}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeWidth={1}
                      strokeDasharray="5 7"
                    />
                  ) : null}
                  <text
                    x={pad.l - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize={11}
                    fontWeight={500}
                    fontFamily="system-ui, sans-serif"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            <line x1={pad.l} y1={baseY} x2={W - pad.r} y2={baseY} stroke="#64748b" strokeWidth={1.35} />

            {bars.map((b, i) => {
              const x = barX(i);
              const h = barH(b.v);
              const y = barY(b.v);
              const labelY = h < 18 ? baseY - 14 : y - 12;
              return (
                <g key={b.label}>
                  {h >= 1 ? (
                    <rect
                      x={x}
                      y={y}
                      width={bw}
                      height={h}
                      rx={9}
                      ry={9}
                      fill={`url(#${b.grad})`}
                      stroke={b.stroke}
                      strokeOpacity={0.28}
                      strokeWidth={1}
                    />
                  ) : null}
                  <text
                    x={x + bw / 2}
                    y={labelY}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize={13}
                    fontWeight={600}
                    fontFamily="system-ui, sans-serif"
                  >
                    {b.v}
                  </text>
                  <text
                    x={x + bw / 2}
                    y={baseY + 24}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize={11}
                    fontWeight={600}
                    fontFamily="system-ui, sans-serif"
                    letterSpacing="0.06em"
                  >
                    {b.short}
                  </text>
                </g>
              );
            })}
          </svg>

          {sum === 0 ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-white/90 via-white/70 to-transparent">
              <p className="mx-4 max-w-md rounded-lg border border-dashed border-slate-300 bg-white/95 px-4 py-3 text-center text-sm font-medium leading-relaxed text-slate-600 shadow-sm">
                Aún no hay solicitudes con estado. Los datos se mostrarán al recibir cotizaciones o contactos desde el sitio público.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
