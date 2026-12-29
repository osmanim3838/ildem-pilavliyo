import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/paket-servis"].map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: "weekly" as const, priority: path ? 0.8 : 1 }));
}
