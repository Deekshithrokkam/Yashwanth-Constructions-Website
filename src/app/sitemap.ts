import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = ["", "#about", "#services", "#process", "#testimonials", "#contact"];

  return sections.map((section) => ({
    url: `${siteConfig.url}/${section}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: section === "" ? 1 : 0.7,
  }));
}
