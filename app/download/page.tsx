import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { WEB_APP, ANDROID_APP, AccessNote, PrivacyNote } from "@/components/CampaignAccess";

export const metadata = {
  title: "Get MedMoods — Web & Android",
  description: "Access MedMoods in your browser or download the Android app on Google Play. Track and share medication experiences.",
  alternates: { canonical: "/download" },
};
const screens = [{src:"/new-card.png",alt:"Medication tracking"},{src:"/feed.png",alt:"Community feed"},{src:"/journey.png",alt:"Journey insights"},{src:"/weekly-summary.png",alt:"Weekly summary"}];

export default function DownloadPage() {
  return <><NavBar/><main>
    <section className="bg-[#EEF7F4] px-5 py-14 text-center sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl"><Image src="/brand-icon.svg" alt="MedMoods app icon" width={88} height={88} className="mx-auto rounded-2xl"/><p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary-dark">Available on web and Android</p><h1 className="mt-3 text-5xl font-bold tracking-tight text-[#163E3C] sm:text-6xl">Get MedMoods.</h1><p className="mt-4 text-xl font-semibold text-primary-dark">Real Experiences. Real People.</p><p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">Track how your medications make you feel, share personal experiences and prepare for conversations with your healthcare provider.</p><div className="mt-5"><AccessNote/></div></div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-5 text-left md:grid-cols-2">
        <article className="flex flex-col rounded-3xl border border-primary/15 bg-white p-7 shadow-sm"><p className="text-xs font-bold uppercase tracking-widest text-primary-dark">No installation needed</p><h2 className="mt-3 text-3xl font-bold text-ink">MedMoods Web</h2><p className="mt-3 leading-relaxed text-muted">Use your browser on iPhone, Android, tablet or computer. Start with an anonymous account without providing your email.</p><a href={WEB_APP} className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-dark px-5 py-3 font-semibold text-white hover:bg-primary">Open Web App</a></article>
        <article className="flex flex-col rounded-3xl bg-[#164B47] p-7 text-white shadow-sm"><p className="text-xs font-bold uppercase tracking-widest text-[#A6DBD0]">Official Android app</p><h2 className="mt-3 text-3xl font-bold">MedMoods for Android</h2><p className="mt-3 leading-relaxed text-[#D6EAE6]">Download MedMoods from Google Play. Review device compatibility, availability and subscription options in the store.</p><a href={ANDROID_APP} className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-primary-dark hover:bg-mint">Get it on Google Play</a></article>
      </div>
      <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-muted">Using an iPhone? <a href={WEB_APP} className="font-semibold text-primary-dark underline underline-offset-4">Continue on the web.</a> No native iOS app is being advertised at this time.</p>
    </section>
    <section className="bg-white px-5 py-16 sm:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-center text-3xl font-bold tracking-tight text-ink">Explore MedMoods</h2><div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">{screens.map(s=><figure key={s.src} className="rounded-2xl bg-[#EEF7F4] p-3 text-center sm:p-5"><Image src={s.src} alt={s.alt} width={200} height={350} className="mx-auto h-auto w-full max-w-[200px] rounded-xl bg-white object-contain shadow-md"/><figcaption className="mt-3 text-sm font-semibold text-ink">{s.alt}</figcaption></figure>)}</div><div className="mt-8 text-center"><Link href="/#demo" className="font-semibold text-primary-dark underline underline-offset-4">See MedMoods in action</Link></div></div></section>
    <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8"><h2 className="text-2xl font-bold text-ink">Before you get started</h2><p className="mt-3 leading-relaxed text-muted">MedMoods is intended for adults ages 18 and over. The Google Play content rating describes content suitability and does not change account eligibility. Core features are free; MedMoods+ is optional.</p><div className="mt-4"><PrivacyNote/></div></section>
  </main><Footer/></>;
}
