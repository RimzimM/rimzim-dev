import type { MetadataRoute } from "next";
import { site } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/projects/job-tracker`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
