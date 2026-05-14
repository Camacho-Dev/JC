import { describe, expect, it } from "vitest";
import { rewriteLoopbackPublicUrl } from "@/lib/rewriteLoopbackPublicUrl";

describe("rewriteLoopbackPublicUrl", () => {
  it("reescribe 127.0.0.1 al host de página", () => {
    expect(rewriteLoopbackPublicUrl("http://127.0.0.1:3040/api", "192.168.1.10")).toBe("http://192.168.1.10:3040/api");
  });

  it("reescribe localhost", () => {
    expect(rewriteLoopbackPublicUrl("http://localhost:3010/login", "10.0.0.5")).toBe("http://10.0.0.5:3010/login");
  });

  it("no modifica URLs que ya tienen otro host", () => {
    const u = "https://cdn.ejemplo.com/img.png";
    expect(rewriteLoopbackPublicUrl(u, "192.168.1.1")).toBe(u);
  });

  it("no reescribe si el host de página es loopback", () => {
    const b = "http://127.0.0.1:3040";
    expect(rewriteLoopbackPublicUrl(b, "127.0.0.1")).toBe(b);
    expect(rewriteLoopbackPublicUrl(b, "localhost")).toBe(b);
  });
});
