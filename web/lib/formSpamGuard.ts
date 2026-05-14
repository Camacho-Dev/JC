/** Nombre del campo trampa (no debe enviarse lleno por humanos). */
export const JC_HONEYPOT = "jc_company_website";

export function honeypotFilled(fd: FormData): boolean {
  const v = fd.get(JC_HONEYPOT);
  return typeof v === "string" && v.trim().length > 0;
}

/** Tiempo mínimo desde montaje del formulario (ms) para reducir envíos automáticos instantáneos. */
export const MIN_FORM_MS = 1400;
