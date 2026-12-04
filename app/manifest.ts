import type { MetadataRoute } from "next";
import { companyDescription, companyName } from "@/lib/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: companyName,
    short_name: "Evergreen Malaysia",
    description: companyDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0d1c13",
    theme_color: "#0d1c13",
    lang: "en-MY",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
