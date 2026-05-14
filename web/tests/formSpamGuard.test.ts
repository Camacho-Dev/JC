import { describe, expect, it } from "vitest";
import { honeypotFilled, JC_HONEYPOT, MIN_FORM_MS } from "@/lib/formSpamGuard";

describe("formSpamGuard", () => {
  it("honeypotFilled es false cuando el campo trampa está vacío", () => {
    const fd = new FormData();
    fd.set(JC_HONEYPOT, "");
    expect(honeypotFilled(fd)).toBe(false);
  });

  it("honeypotFilled es true si el trampa tiene texto", () => {
    const fd = new FormData();
    fd.set(JC_HONEYPOT, "http://spam.example");
    expect(honeypotFilled(fd)).toBe(true);
  });

  it("MIN_FORM_MS es un número positivo razonable", () => {
    expect(MIN_FORM_MS).toBeGreaterThan(500);
    expect(MIN_FORM_MS).toBeLessThan(10_000);
  });
});
