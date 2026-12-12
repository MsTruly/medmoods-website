import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";
import { articleImage, blogName, readingTime } from "../articles";
import { publicArticles } from "../published";
import { AccessButtons } from "@/components/CampaignAccess";

export const revalidate = 60;

type ArticlePageProps = { params: Promise<{ slug: string }> };

async function getArticle(params: ArticlePageProps["params"]) {
  const { slug } = await params;
  const article = (await publicArticles()).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  const title = `${article.title} | ${blogName}`;
  const cover = articleImage(article);
  const path = `/blog/${article.slug}`;

  return {
    title,
    description: article.description,
    alternates: { canonical: path },
    openGraph: { title, description: article.description, url: path, type: "article", siteName: "MedMoods", images: cover ? [{ url: cover.image, alt: cover.imageAlt }] : ["/opengraph-image"], publishedTime: article.publishedAt, modifiedTime: article.updatedAt },
    twitter: { card: "summary_large_image", title, description: article.description, images: [cover?.image ?? "/opengraph-image"] },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const cover = articleImage(article);
  const related = (await publicArticles()).filter(({ slug }) => slug !== article.slug).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3);
  const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
  const articleUrl = `${siteUrl}/blog/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: cover ? new URL(cover.image, siteUrl).href : undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: article.category,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Organization", name: "MedMoods Editorial Team", url: `${siteUrl}/blog/editorial` },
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
            <p className="mt-4 text-sm text-muted"><Link href="/blog/editorial" className="underline underline-offset-4">MedMoods Editorial Team</Link> · {readingTime(article)} min read</p>
            {article.publishedAt && <p className="mt-2 text-sm text-muted">Published <time dateTime={article.publishedAt}>{dateLabel.format(new Date(article.publishedAt))}</time>{article.updatedAt && article.updatedAt !== article.publishedAt && <> · Updated <time dateTime={article.updatedAt}>{dateLabel.format(new Date(article.updatedAt))}</time></>}</p>}
          </header>
          {cover && <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl bg-[#E5F1EB]">
            <Image src={cover.image} alt={cover.imageAlt} fill priority sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
          </div>}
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
            {related.map((entry) => (
              <li key={entry.slug}><Link href={`/blog/${entry.slug}`} className="text-primary-dark underline underline-offset-4">{entry.title}</Link></li>
            ))}
          </ul>
        </aside>
        <div className="mt-6 space-y-4 rounded-2xl bg-white p-6">
          <Link href="/#demo" className="font-semibold text-primary-dark underline underline-offset-4">Watch the MedMoods walkthrough</Link>
          <AccessButtons />
        </div>
      </main>
      <Footer />
    </>
  );
}
