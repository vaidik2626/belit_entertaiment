import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { talent } from "@/content/talent";

/** Placeholder entries are left out until they're replaced with real content. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...projects
      .filter((p) => !p.placeholder)
      .map((p) => ({ url: `${site.url}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...talent
      .filter((t) => !t.placeholder)
      .map((t) => ({ url: `${site.url}/talent/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
