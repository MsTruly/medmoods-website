"use client";

import { useState } from "react";
import Link from "next/link";

type ArticleSummary = { slug: string; title: string; description: string; category: string };

export default function ArticleList({ articles }: { articles: ArticleSummary[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(articles.map((article) => article.category))].sort();
  const search = query.trim().toLowerCase();
  const results = articles.filter((article) =>
    (!category || article.category === category) &&
    [article.title, article.description, article.category].join(" ").toLowerCase().includes(search)
  );

  return (
    <>
      <div className="grid gap-4 rounded-2xl border border-primary/15 bg-white p-5 sm:grid-cols-[2fr_1fr]">
        <label className="grid gap-2 text-sm font-semibold">
          Search articles
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by topic or title"
            className="min-w-0 rounded-lg border border-primary/25 bg-white px-3 py-2.5 font-normal focus-visible:outline-primary" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Topic
          <select value={category} onChange={(event) => setCategory(event.target.value)}
            className="min-w-0 rounded-lg border border-primary/25 bg-white px-3 py-2.5 font-normal focus-visible:outline-primary">
            <option value="">All topics</option>
            {categories.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
      </div>
      <p className="sr-only" role="status">{results.length} {results.length === 1 ? "article" : "articles"} found</p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {results.map((article) => (
          <article key={article.slug} className="flex flex-col rounded-2xl border border-primary/15 bg-white p-6">
            <p className="text-sm font-semibold text-primary-dark">{article.category}</p>
            <h2 className="mt-3 text-xl font-bold leading-tight">
              <Link href={`/blog/${article.slug}`} className="hover:underline">
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{article.description}</p>
          </article>
        ))}
      </div>
      {results.length === 0 && <p className="text-muted">No articles found. Try another search or choose a different topic.</p>}
    </>
  );
}
