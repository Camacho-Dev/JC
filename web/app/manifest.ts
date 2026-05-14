import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JC Constructora",
    short_name: "JC",
    description: "Construcción residencial y comercial, remodelaciones, arquitectura e ingeniería.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#1e5a8c",
    lang: "es",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
