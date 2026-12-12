import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Editorial Team and Standards | MedMoods Insights",
  description: "How the MedMoods Editorial Team writes, sources, reviews, and corrects medication experience guides.",
  alternates: { canonical: "/blog/editorial" },
};

export default function EditorialPage() {
  return <>
    <NavBar />
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-14">
      <Link href="/blog" className="font-semibold text-primary-dark underline">MedMoods Insights</Link>
      <h1 className="text-4xl font-bold">MedMoods Editorial Team</h1>
      <p>We write practical guides about tracking, organizing, and communicating personal medication experiences. MedMoods publishes these guides as the organization behind the medication experience app.</p>
      <h2 className="text-2xl font-bold">Editorial standards</h2>
      <ul className="list-disc space-y-3 pl-6">
        <li>We link to relevant primary or public-health sources and use fictional examples for tracking exercises.</li>
        <li>We discuss organization and communication. Treatment decisions belong with a licensed healthcare professional.</li>
        <li>Community posts stay separate from editorial articles. We disclose MedMoods’ role when a guide discusses the product.</li>
        <li>We show publication dates and update dates for substantive changes. Use the contact page to flag a correction or an outdated source.</li>
      </ul>
      <Link href="/contact" className="font-semibold text-primary-dark underline">Contact the editorial team</Link>
    </main>
    <Footer />
  </>;
}
