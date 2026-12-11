import Image from "next/image";
import { AccessButtons } from "./CampaignAccess";

export default function PromoVideo() {
  const source = process.env.NEXT_PUBLIC_MEDMOODS_PROMO_VIDEO_URL;
  return <section id="demo" className="scroll-mt-24 bg-[#123D3B] px-5 py-16 text-white sm:px-8 sm:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#A6DBD0]">Meet MedMoods</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Your medication journey, in one place.</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[#D6EAE6]">Record your experiences, explore the community and organize the details you want to discuss with your healthcare provider.</p>
        <div className="mt-8"><AccessButtons light /></div>
      </div>
      <div className="mx-auto w-full max-w-[280px] rounded-[2rem] border border-white/20 bg-[#0B2625] p-3 shadow-2xl">
        {source ? <video className="aspect-[9/16] w-full rounded-[1.5rem] bg-black object-contain" controls playsInline preload="none" poster="/welcome.png" aria-label="MedMoods promotional product demonstration"><source src={source} type="video/mp4"/>Your browser does not support video playback.</video> : <Image src="/welcome.png" alt="MedMoods welcome screen" width={280} height={498} className="aspect-[9/16] w-full rounded-[1.5rem] bg-white object-contain"/>}
      </div>
    </div>
  </section>;
}
