import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const paths = [
  ".next",
  ".turbo",
  join("node_modules", ".cache"),
];

for (const rel of paths) {
  const p = join(root, rel);
  if (!existsSync(p)) continue;
  rmSync(p, { recursive: true, force: true });
  console.log("Eliminado:", rel);
}
console.log("Listo. Vuelve a ejecutar npm run dev.");
