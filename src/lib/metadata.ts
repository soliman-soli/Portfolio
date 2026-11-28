import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

/**
 * Shared per-page metadata builder so every case study has its own
 * canonical URL, Open Graph article tags, Twitter card, and OG image.
 */
export function buildProjectMetadata(params: {
  slug: string;
  title: string;
  description: string;
}): Metadata {
  const url = `${siteConfig.url}/projects/${params.slug}`;
  const fullTitle = `${params.title} · ${siteConfig.name}`;

  return {
    title: params.title,
    description: params.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: params.description,
      url,
      siteName: siteConfig.name,
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: params.description,
      images: ["/opengraph-image"],
    },
  };
}
