import type { MetadataRoute } from "next";
import { appConfig } from "@/config/app";

/** Makes the app installable. The second large icon has more room at the edges, so it also fits round shapes. */
export default function manifest(): MetadataRoute.Manifest {
  const icon = { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" };
  return {
    id: "/",
    name: appConfig.appName,
    short_name: appConfig.shortName,
    description: appConfig.tagline,
    lang: "de",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf1dc",
    theme_color: "#fbf1dc",
    categories: ["education"],
    icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, icon, { ...icon, src: "/icons/icon-maskable-512.png", purpose: "maskable" }],
  };
}
