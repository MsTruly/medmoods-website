import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { AccessButtons } from "@/components/CampaignAccess";
import ArticleList from "./ArticleList";
import Newsletter from "./Newsletter";
import { articleImage, blogDescription, blogName, featuredSlug, readingTime } from "./articles";
import { publicArticles } from "./published";

export const revalidate = 60;

export const metadata: Metadata = {
  title: `${blogName} | Medication Experience Guides`,
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: { title: blogName, description: blogDescription, url: "/blog", type: "website", images: ["/insight/medication-routine.jpg"] },
  twitter: { card: "summary_large_image", title: blogName, description: blogDescription, images: ["/insight/medication-routine.jpg"] },
};

export default async function BlogPage() {
  const articles = await publicArticles();
  const featured = articles.find(({ slug }) => slug === featuredSlug) ?? articles[0];
  const cover = articleImage(featured);
  const displayedImages = new Set(cover ? [cover.image] : []);
  const summaries = articles.map((article) => {
    const image = articleImage(article)?.image;
    const displayImage = image && !displayedImages.has(image) ? image : undefined;
    if (displayImage) displayedImages.add(displayImage);
    return {
      slug: article.slug,
      title: article.title,
      description: article.description,
      category: article.category,
      image: displayImage,
      minutes: readingTime(article),
    };
  });

  return (
    <>
      <NavBar />
      <main className="bg-[#F7F8F4]">
        <header className="bg-[#123D3B] px-6 pb-28 pt-12 text-white sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{blogName}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#D6EAE6]">{blogDescription}</p>
          </div>
        </header>
        <div className="mx-auto -mt-16 max-w-6xl px-6">
          <article className="grid overflow-hidden rounded-3xl bg-[#E5F1EB] shadow-sm md:grid-cols-2">
            {cover && <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[370px]">
              <Image src={cover.image} alt={cover.imageAlt} fill priority sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-[50%_65%]" />
            </div>}
            <div className="self-center p-7 sm:p-12">
              <p className="text-sm font-semibold text-primary-dark">Featured guide · {readingTime(featured)} min read</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                <Link href={`/blog/${featured.slug}`} className="hover:underline">{featured.title}</Link>
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">{featured.description}</p>
              <Link href={`/blog/${featured.slug}`} className="mt-6 inline-block rounded-xl bg-primary-dark px-5 py-3 font-semibold text-white hover:bg-primary">
                Read the guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </div>
        <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16" aria-labelledby="latest-articles">
          <h2 id="latest-articles" className="text-3xl font-bold tracking-tight">Latest articles</h2>
          <ArticleList articles={summaries} featuredSlug={featured.slug} />
          <div className="mt-12 grid gap-6 rounded-3xl bg-[#123D3B] p-7 text-white sm:p-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Track your own experiences</h2>
              <Link href="/#demo" className="mt-3 inline-block text-[#D6EAE6] underline underline-offset-4">Watch the MedMoods walkthrough</Link>
              <div className="mt-5"><AccessButtons light /></div>
            </div>
            <Newsletter />
          </div>
          <Link href="/blog/editorial" className="mt-6 inline-block text-sm font-semibold text-primary-dark underline underline-offset-4">Meet our editorial team and read our standards</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
