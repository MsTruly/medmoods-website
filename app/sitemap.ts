import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { articles } from "./blog/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = ["/", "/about", "/blog", "/community-guidelines", "/contact", "/download", "/faq", "/features", "/privacy", "/terms"];
  return [...publicPages, ...articles.map(({ slug }) => `/blog/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
