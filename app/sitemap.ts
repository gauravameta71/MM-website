import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "services",
    "white-label",
    "how-we-work",
    "about",
    "contact",
    "examples",
    "privacy",
    "terms",
    "accessibility",
    ...services.map((s) => `services/${s.slug}`),
  ].map((path) => ({
    url: `${site.domain}/${path}${path ? "/" : ""}`,
    changeFrequency: path ? "monthly" : "weekly",
    priority: path ? 0.7 : 1,
  }));
}
