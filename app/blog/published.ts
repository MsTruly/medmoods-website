import { cache } from "react";
import { blogDatabase } from "@/lib/blog-db";
import { articles, type Article } from "./articles";

export const publicArticles = cache(async (): Promise<Article[]> => {
  const baseline = articles.map((article) => ({ ...article, publishedAt: process.env.BLOG_LAUNCH_DATE }));
  const database = blogDatabase();
  if (!database) return baseline;

  const { data, error } = await database.from("insight_editions")
    .select("slug, article, publish_at")
    .lte("publish_at", new Date().toISOString())
    .order("publish_at", { ascending: true });
  if (error) throw new Error("Could not load MedMoods Insights editions");

  const bySlug = new Map(baseline.map((article) => [article.slug, article]));
  for (const edition of data) {
    const previous = bySlug.get(edition.slug);
    bySlug.set(edition.slug, {
      ...(edition.article as Article),
      slug: edition.slug,
      publishedAt: previous?.publishedAt ?? edition.publish_at,
      updatedAt: previous ? edition.publish_at : undefined,
    });
  }
  return [...bySlug.values()].sort((a, b) =>
    (b.updatedAt ?? b.publishedAt ?? "").localeCompare(a.updatedAt ?? a.publishedAt ?? "")
  );
});
