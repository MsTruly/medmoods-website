"use client";

import { useState } from "react";
import { AccessButtons } from "./CampaignAccess";

const walkthroughVideoId = "ABEB2wyHC20";

export default function PromoVideo() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return <section id="demo" className="scroll-mt-24 bg-[#123D3B] px-5 py-16 text-white sm:px-8 sm:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#A6DBD0]">Meet MedMoods</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Your medication journey, in one place.</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[#D6EAE6]">Record your experiences, explore the community and organize the details you want to discuss with your healthcare provider.</p>
      </div>
      <figure className="mx-auto w-full max-w-2xl rounded-2xl border border-white/20 bg-[#0B2625] p-3 shadow-2xl">
        {videoLoaded ? <iframe
          className="block aspect-video min-h-[200px] w-full rounded-xl bg-black"
          title="MedMoods app walkthrough"
          src={`https://www.youtube-nocookie.com/embed/${walkthroughVideoId}?autoplay=1&playsinline=1`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        /> : <button
          type="button"
          aria-describedby="walkthrough-privacy"
          onClick={() => setVideoLoaded(true)}
          className="grid aspect-video min-h-[200px] w-full place-items-center rounded-xl bg-cover bg-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          style={{ backgroundImage: "url('/medmoods-professional-walkthrough-poster.svg')" }}
        >
          <span className="rounded-lg bg-[#0B2625] px-4 py-3 font-semibold text-white">Load YouTube video</span>
        </button>}
        <p id="walkthrough-privacy" className="mt-2 text-sm text-[#D6EAE6]">
          Playing the walkthrough connects to YouTube.
        </p>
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
