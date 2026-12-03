import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: "website", images: ["/social-card.png"] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: ["/social-card.png"] },
  };
}
