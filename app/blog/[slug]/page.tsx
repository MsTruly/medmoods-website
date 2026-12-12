import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";
import { articles, blogName } from "../articles";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: ArticlePageProps["params"]) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  const title = `${article.title} | ${blogName}`;
  const path = `/blog/${article.slug}`;

  return {
    title,
    description: article.description,
    alternates: { canonical: path },
    openGraph: { title, description: article.description, url: path, type: "article", siteName: "MedMoods" },
    twitter: { card: "summary_large_image", title, description: article.description, images: ["/opengraph-image"] },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const articleUrl = `${siteUrl}/blog/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    articleSection: article.category,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Organization", name: "MedMoods", url: siteUrl },
    publisher: { "@type": "Organization", name: "MedMoods", url: siteUrl },
  };

  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <Link href="/blog" className="font-semibold text-primary-dark underline underline-offset-4">Back to {blogName}</Link>
        <article className="mt-6 rounded-2xl border border-primary/15 bg-white p-6 sm:p-10">
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }} />
          <header className="border-b border-primary/15 pb-6">
            <p className="font-semibold text-primary-dark">{article.category}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{article.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{article.description}</p>
            <p className="mt-4 text-sm text-muted">By MedMoods</p>
          </header>
          {article.sections.map((section) => (
            <section key={section.heading} className="mt-7">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-relaxed">{paragraph}</p>)}
            </section>
          ))}
          <section className="mt-8 border-t border-primary/15 pt-6">
            <h2 className="text-lg font-bold">Further reading</h2>
            <p className="mt-2"><a href={article.source.href} className="text-primary-dark underline underline-offset-4">{article.source.label}</a></p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              These guides cover personal tracking and organization. Talk with a licensed healthcare professional about treatment decisions.
            </p>
          </section>
        </article>
        <aside className="mt-6 rounded-2xl bg-white p-6">
          <h2 className="text-lg font-bold">Keep reading</h2>
          <ul className="mt-3 space-y-2">
            {articles.filter((entry) => entry.slug !== article.slug).map((entry) => (
              <li key={entry.slug}><Link href={`/blog/${entry.slug}`} className="text-primary-dark underline underline-offset-4">{entry.title}</Link></li>
            ))}
          </ul>
        </aside>
        <Link href="/#demo" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark">
          Watch the MedMoods demo
        </Link>
      </main>
      <Footer />
    </>
  );
}
