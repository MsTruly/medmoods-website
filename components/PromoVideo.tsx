import { AccessButtons } from "./CampaignAccess";

const walkthroughVideoId = "xOrHAPH3bl4";

export default function PromoVideo() {
  return <section id="demo" className="scroll-mt-24 bg-[#123D3B] px-5 py-16 text-white sm:px-8 sm:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#A6DBD0]">Meet MedMoods</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Your medication journey, in one place.</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[#D6EAE6]">Record your experiences, explore the community and organize the details you want to discuss with your healthcare provider.</p>
      </div>
      <figure className="mx-auto w-full max-w-2xl rounded-2xl border border-white/20 bg-[#0B2625] p-3 shadow-2xl">
        <iframe
          className="block aspect-video min-h-[200px] w-full rounded-xl bg-black"
          title="MedMoods app walkthrough"
          src={`https://www.youtube-nocookie.com/embed/${walkthroughVideoId}?playsinline=1`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#D6EAE6]">
          <span>MedMoods walkthrough</span>
          <a href={`https://www.youtube.com/watch?v=${walkthroughVideoId}`} className="underline underline-offset-4">Watch on YouTube</a>
        </figcaption>
        <div className="mt-4" role="group" aria-label="Get MedMoods"><AccessButtons light /></div>
        <details className="mt-3 text-sm text-[#D6EAE6]">
          <summary className="cursor-pointer">Read the transcript</summary>
          <p className="mt-2"><a href="/medmoods-walkthrough-transcript.txt" className="underline underline-offset-4">Open the walkthrough transcript</a></p>
        </details>
      </figure>
    </div>
  </section>;
}
