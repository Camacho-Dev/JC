"use client";

import { useEffect, useState } from "react";

const KEY = "jc-demo-banner-dismissed";

export function DemoSiteBanner() {
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem(KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (visible === null || !visible) return null;

  function dismiss() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* */
    }
    setVisible(false);
  }

  return (
    <div
      role="region"
      aria-label="Aviso de sitio de demostración"
      className="fixed bottom-0 left-0 right-0 z-[120] border-t border-brand/20 bg-ink px-4 py-3 text-center text-sm text-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
    >
      <p className="mx-auto max-w-3xl leading-snug">
        <strong className="text-brand-light">Demo:</strong> sesión y datos de ejemplo; no uses contraseñas reales ni
        información sensible. La API puede reiniciarse y borrar datos en memoria.
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/80 underline-offset-2 hover:text-white hover:underline"
      >
        Entendido, ocultar
      </button>
    </div>
  );
}
