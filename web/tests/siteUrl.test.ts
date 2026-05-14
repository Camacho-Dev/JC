import { describe, expect, it } from "vitest";
import { getSiteUrl } from "@/lib/siteUrl";

describe("getSiteUrl", () => {
  it("devuelve URL absoluta sin barra final", () => {
    const u = getSiteUrl();
    expect(u).not.toMatch(/\/$/);
    expect(u.startsWith("http")).toBe(true);
  });
});
