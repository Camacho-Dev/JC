/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_JC_API_URL: process.env.NEXT_PUBLIC_JC_API_URL || "http://127.0.0.1:3040",
    NEXT_PUBLIC_JC_PUBLIC_URL: process.env.NEXT_PUBLIC_JC_PUBLIC_URL || "http://127.0.0.1:3000",
    NEXT_PUBLIC_JC_PORTAL_URL: process.env.NEXT_PUBLIC_JC_PORTAL_URL || "http://127.0.0.1:3020",
  },
};

export default nextConfig;
