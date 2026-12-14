import Link from "next/link";
import Image from "next/image";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import PromoVideo from "@/components/PromoVideo";
import { siteUrl } from "@/lib/site";
import { AccessButtons, AccessNote, PrivacyNote, WEB_APP } from "@/components/CampaignAccess";

export const metadata = { alternates: { canonical: "/" } };

const features = [
  {title:"See what’s on your schedule", body:"Home shows your next scheduled dose when you have one. Log how you feel with a free daily mood check-in.", image:"/today-home.jpg", alt:"Today dashboard with the next scheduled dose and daily mood check-in"},
  {title:"Connect through shared experiences", body:"Read and share personal medication experiences with the community. Posts do not display your name, email or account ID.", image:"/feed.png", alt:"MedMoods community feed"},
  {title:"Prepare for conversations with your doctor", body:"With MedMoods+, create a PDF summary of your medication history and side effects to share at your next appointment.", image:"/journey.png", alt:"Medication journey screen"},
];
const questions = [
  ["Is MedMoods a medical advice app?","No. MedMoods helps you record and share personal medication experiences. It does not diagnose, prescribe or recommend treatment."],
  ["Can I use MedMoods on my iPhone?","Yes, use the web app in your browser. Android users can also download MedMoods from Google Play."],
  ["Do I need to provide my email to get started?","You can begin with an anonymous account without providing an email. Linking an email helps you recover your account and access subscription options."],
  ["Who can use MedMoods?","MedMoods is intended for adults aged 18 and older. The Google Play content rating is separate from account eligibility."],
];
const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "MedMoods", url: siteUrl, logo: `${siteUrl}/medmoods-icon-v2-180.png` },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "MedMoods", url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }} />
    <NavBar />
    <main>
      <section className="overflow-hidden bg-[#EEF7F4] px-5 py-14 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-dark">Your medication experience platform</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.06] tracking-tight text-[#163E3C] sm:text-6xl">Your medication experience matters.</h1>
            <p className="mt-5 text-xl font-semibold text-primary-dark">Real Experiences. Real People.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">Track how your medications make you feel, connect through shared experiences, and prepare for more informed conversations with your healthcare provider.</p>
            <div className="mt-8"><AccessButtons /></div>
            <div className="mt-4"><AccessNote /></div>
            <a href="#demo" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-dark underline underline-offset-4">See MedMoods in action <span aria-hidden="true">↓</span></a>
          </div>
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#D7ECE6] px-5 py-8 sm:min-h-[510px]">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[45px] border-white/25" aria-hidden="true"/>
            <div className="relative flex items-center justify-center gap-3 sm:gap-6">
              <Image priority src="/today-home.jpg" alt="Today dashboard in MedMoods" width={220} height={390} className="w-[42%] max-w-[220px] -rotate-3 rounded-[1.4rem] border-4 border-white bg-white object-contain shadow-xl"/>
              <Image priority src="/feed.png" alt="Explore the MedMoods community" width={220} height={390} className="mt-8 w-[42%] max-w-[220px] rotate-3 rounded-[1.4rem] border-4 border-white bg-white object-contain shadow-xl"/>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-primary/10 bg-white px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-3 text-center text-sm font-semibold text-primary-dark"><span>Medication experience tracking</span><span>Anonymous community posting</span><span>No medical advice</span><span>Web &amp; Android access</span></div>
      </section>
      <PromoVideo />
      <section id="features" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary-dark">How it works</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">Your experience, on your terms.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map(f=><article key={f.title} className="flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-[#F5FAF8]"><div className="p-6"><h3 className="text-xl font-bold text-ink">{f.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{f.body}</p></div><div className="mt-auto flex justify-center bg-[#E3F1EC] px-4 pt-6"><Image src={f.image} alt={f.alt} width={200} height={350} className="h-[310px] w-auto max-w-full rounded-t-2xl border-4 border-b-0 border-white object-contain shadow-lg"/></div></article>)}
          </div>
          <div className="mt-8"><Link href="/features" className="font-semibold text-primary-dark underline underline-offset-4">Explore all features</Link></div>
        </div>
      </section>
      <section className="bg-[#E9F4EF] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-widest text-primary-dark">Privacy matters</p><h2 className="mt-3 text-4xl font-bold tracking-tight text-ink">Share what you choose.</h2><p className="mt-4 leading-relaxed text-muted">Your medication history is personal. MedMoods lets you choose what to publish in the community and which medication cards to share with trusted Care Partners.</p><Link href="/privacy" className="mt-5 inline-block font-semibold text-primary-dark underline underline-offset-4">Read our privacy policy</Link></div>
          <div className="grid gap-3">{["Community posts do not display your name, email or account ID.","Start with an anonymous account, without an email.","Our privacy policy prohibits selling your data or using health information for advertising.","MedMoods+ Care Partner access can be revoked."].map(t=><div key={t} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-ink"><span aria-hidden="true" className="font-bold text-primary-dark">✓</span>{t}</div>)}</div>
        </div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl"><h2 className="text-center text-4xl font-bold tracking-tight text-ink">Start free. Upgrade when you're ready.</h2><div className="mt-9 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-primary/20 p-7"><h3 className="text-2xl font-bold text-ink">MedMoods Free</h3><p className="mt-4 text-4xl font-bold text-primary-dark">$0</p><p className="mt-3 text-muted">Medication cards, community experiences and daily mood check-ins.</p><a href={WEB_APP} className="mt-6 inline-block rounded-xl border border-primary-dark px-5 py-3 font-semibold text-primary-dark">Start free</a></article>
          <article className="rounded-3xl bg-[#164B47] p-7 text-white"><h3 className="text-2xl font-bold">MedMoods+</h3><p className="mt-4 text-xl font-semibold">Monthly and yearly plans</p><p className="mt-4 text-[#D6EAE6]">Detailed mood and symptom tracking, advanced trends, PDF summaries and Care Partner access.</p><a href={WEB_APP+"/paywall"} className="mt-6 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-primary-dark">Explore MedMoods+</a><p className="mt-4 text-xs text-[#D6EAE6]">See your price and any eligible offer at web checkout or in Google Play before subscribing.</p></article>
        </div></div>
      </section>
      <section className="bg-[#F5FAF8] px-5 py-16 sm:px-8"><div className="mx-auto max-w-3xl"><h2 className="text-3xl font-bold tracking-tight text-ink">Common questions</h2><div className="mt-6 divide-y divide-primary/10">{questions.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-semibold text-ink">{q}</summary><p className="mt-3 leading-relaxed text-muted">{a}</p></details>)}</div><Link href="/faq" className="mt-4 inline-block font-semibold text-primary-dark underline underline-offset-4">More help and FAQs</Link></div></section>
      <section className="bg-[#123D3B] px-5 py-16 text-white sm:px-8"><div className="mx-auto max-w-4xl text-center"><h2 className="text-4xl font-bold tracking-tight">Your medication experience starts here.</h2><p className="mt-3 text-lg text-[#D6EAE6]">Real Experiences. Real People.</p><div className="mt-8 flex justify-center"><AccessButtons light /></div><p className="mt-4 text-sm text-[#D6EAE6]">For adults 18 and older.</p></div></section>
      <div className="mx-auto max-w-5xl px-5 py-7"><PrivacyNote /></div>
    </main><Footer />
  </>;
}
