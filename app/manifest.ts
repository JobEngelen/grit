import type { MetadataRoute } from "next";
import { seoConfig } from "./seo";
import { site } from "./site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seoConfig.siteName,
    short_name: site.shortName,
    description: seoConfig.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe6",
    theme_color: seoConfig.themeColor,
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
