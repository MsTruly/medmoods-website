import Link from "next/link";

export const WEB_APP = "https://app.medmoods.com";
export const ANDROID_APP = "https://play.google.com/store/apps/details?id=com.medmoods.app";
export function AccessButtons({ light = false }: { light?: boolean }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
    <a href={WEB_APP} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${light ? "bg-white text-primary-dark hover:bg-mint" : "bg-primary-dark text-white hover:bg-primary"}`}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 1 0 18 16 16 0 0 1 0-18"/></svg>
      Open Web App
    </a>
    <a href={ANDROID_APP} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${light ? "border-white/60 text-white hover:bg-white/10" : "border-primary-dark text-primary-dark bg-white hover:bg-mint"}`}>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 3v18l15-9L5 3Z"/></svg>
      Get it on Google Play
    </a>
  </div>;
}
export function AccessNote() {
  return <p className="text-sm text-muted">For adults 18+ · Free to start · Optional MedMoods+ subscription</p>;
}
export function PrivacyNote() {
  return <p className="text-sm leading-relaxed text-muted">MedMoods is a medication experience platform, not a medical advice service. Community posts reflect individual experiences, not treatment recommendations. Consult a licensed healthcare professional before changing medication. <Link href="/privacy" className="font-semibold text-primary-dark underline underline-offset-4">Privacy policy</Link></p>;
}
