import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Unifica el host de desarrollo: `localhost` y `127.0.0.1` tienen sessionStorage distinto;
 * si inicias sesión en uno y abres `/inicio` en el otro, parece que "no guardó" la sesión.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  if (host !== "localhost") {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.hostname = "127.0.0.1";
  return NextResponse.redirect(url);
}

/**
 * No ejecutar middleware en todo `/_next/*` (chunks, HMR, flight, image…), ni `/api/*` ni favicon.
 * Si solo se excluye `_next/static`, rutas como `/_next/webpack-hmr` pasan por el middleware sin necesidad.
 */
export const config = {
  matcher: ["/((?!api|_next/|favicon\\.ico).*)"],
};
