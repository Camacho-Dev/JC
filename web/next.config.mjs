/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000",
    NEXT_PUBLIC_JC_API_URL: process.env.NEXT_PUBLIC_JC_API_URL || "http://127.0.0.1:3040",
    NEXT_PUBLIC_JC_PORTAL_URL: process.env.NEXT_PUBLIC_JC_PORTAL_URL || "http://127.0.0.1:3020",
    NEXT_PUBLIC_JC_ADMIN_URL: process.env.NEXT_PUBLIC_JC_ADMIN_URL || "http://127.0.0.1:3010",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  /**
   * En desarrollo: evita HTML/JS cacheado de otra sesión (Webpack vs Turbopack, .next viejo),
   * que provoca 404 en webpack.js / main.js y pantalla en blanco.
   */
  async headers() {
    if (process.env.NODE_ENV !== "development") return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, max-age=0, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
