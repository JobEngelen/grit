import type { MetadataRoute } from "next";
import { seoConfig } from "./seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seoConfig.siteName,
    short_name: "GRIT",
    description: seoConfig.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe6",
    theme_color: "#2b1e14",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
