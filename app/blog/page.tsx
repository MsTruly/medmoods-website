import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ArticleList from "./ArticleList";
import { articles, blogDescription, blogName } from "./articles";

export const metadata: Metadata = {
  title: `${blogName} | Medication Experience Guides`,
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: { title: blogName, description: blogDescription, url: "/blog", type: "website" },
  twitter: { card: "summary_large_image", title: blogName, description: blogDescription, images: ["/opengraph-image"] },
};

export default function BlogPage() {
  return (
    <>
      <NavBar />
      <main>
        <header className="bg-[#123D3B] px-6 py-16 text-white sm:py-24">
          <div className="mx-auto max-w-5xl">
            <p className="font-semibold text-[#A6DBD0]">Real Experiences. Real People.</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{blogName}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#D6EAE6]">{blogDescription}</p>
          </div>
        </header>
        <section className="mx-auto max-w-5xl px-6 py-12" aria-label="Articles">
          <ArticleList articles={articles.map(({ slug, title, description, category }) => ({ slug, title, description, category }))} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6">
            <p className="font-semibold">Start tracking your own medication experiences.</p>
            <Link href="/#demo" className="font-semibold text-primary-dark underline underline-offset-4">
              Watch the MedMoods demo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
