import { JC_HONEYPOT } from "@/lib/formSpamGuard";

/** Campo oculto anti-bots + accesible para lectores (vacío = humano). */
export function SpamGuardFields() {
  return (
    <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden>
      <label htmlFor={JC_HONEYPOT}>Empresa (no rellenar)</label>
      <input id={JC_HONEYPOT} type="text" name={JC_HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
