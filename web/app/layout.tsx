import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { DemoSiteBanner } from "@/components/DemoSiteBanner";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import { AuthProvider } from "@/contexts/AuthContext";
import { DevClientRecovery } from "@/components/DevClientRecovery";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { heroImages } from "@/lib/data";
import { getSiteUrl } from "@/lib/siteUrl";

const site = getSiteUrl();
const defaultTitle = "JC Constructora | Construcción integral";
const defaultDesc =
  "Construcción residencial y comercial, remodelaciones, arquitectura e ingeniería. República Dominicana.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: defaultTitle,
    template: "%s | JC Constructora",
  },
  description: defaultDesc,
  applicationName: "JC Constructora",
  authors: [{ name: "JC Constructora" }],
  creator: "JC Constructora",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_DO",
    url: site,
    siteName: "JC Constructora",
    title: defaultTitle,
    description: defaultDesc,
    images: [
      {
        url: heroImages[0],
        width: 1920,
        height: 1080,
        alt: "Construcción integral — JC Constructora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDesc,
    images: [heroImages[0]],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1e5a8c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans" suppressHydrationWarning>
        <OrganizationJsonLd />
        <a
          href="#contenido-principal"
          className="fixed left-4 top-4 z-[200] -translate-y-[200%] rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg outline-none ring-2 ring-brand/40 transition focus:translate-y-0 focus:ring-brand"
        >
          Saltar al contenido
        </a>
        <AuthProvider>
          <DevClientRecovery />
          <ScrollAnimations />
          <main id="contenido-principal" className="flex-1 scroll-mt-20 pb-24 outline-none sm:pb-28">
            {children}
          </main>
          <DemoSiteBanner />
        </AuthProvider>
      </body>
    </html>
  );
}
