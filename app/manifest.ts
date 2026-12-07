import type { MetadataRoute } from "next";
import { data } from "@/lib/data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${data.profile.name} — ${data.profile.title}`,
    short_name: data.profile.name.split(" ")[0],
    description: data.site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07090f",
    theme_color: "#8b5cf6",
    icons: [{ src: "/assets/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
