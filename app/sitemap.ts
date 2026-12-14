import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { publicArticles } from "./blog/published";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publicPages = ["/", "/about", "/blog", "/blog/editorial", "/community-guidelines", "/contact", "/cookies", "/download", "/faq", "/features", "/privacy", "/terms"];
  const articles = await publicArticles();
  return [
    ...publicPages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...articles.map(({ slug, updatedAt, publishedAt }) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified: updatedAt ?? publishedAt,
    })),
  ];
}
