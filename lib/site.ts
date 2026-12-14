import type { Metadata } from "next";

export const siteUrl = "https://www.medmoods.com";

export function publicPageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "MedMoods",
      url: `${siteUrl}${path}`,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MedMoods — Real Experiences. Real People." }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
