import { describe, expect, it } from "vitest";
import { mergeProjectClients } from "@/lib/mergeProjects";

describe("mergeProjectClients", () => {
  it("sobrescribe client cuando hay fila API", () => {
    const list = [{ slug: "a", client: "X", name: "P" }];
    const rows = [{ slug: "a", client: "  Cliente API  " }];
    const out = mergeProjectClients(list, rows);
    expect(out[0].client).toBe("Cliente API");
  });

  it("deja client original si no hay fila", () => {
    const list = [{ slug: "b", client: "Original" }];
    expect(mergeProjectClients(list, [])[0].client).toBe("Original");
  });
});
