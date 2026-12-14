import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy | MedMoods",
  description: "Learn how MedMoods uses essential browser storage, optional analytics and privacy preferences.",
  alternates: { canonical: "https://www.medmoods.com/cookies" },
};
export default function CookiesPage() {
  return <><NavBar/><main className="mx-auto max-w-3xl px-6 py-16">
    <h1 className="text-3xl font-bold text-ink">Cookie Policy</h1>
    <p className="mt-4 leading-relaxed text-muted">This policy covers www.medmoods.com and app.medmoods.com. Cookies and related browser technologies may store information on your device or access information already stored there.</p>
    <h2 className="mt-8 text-xl font-semibold text-ink">Essential technologies</h2>
    <p className="mt-3 leading-relaxed text-muted">The web application uses Supabase authentication cookies to maintain and refresh sign-in sessions. Security services may process technical information to protect the service and prevent abuse. Essential technologies remain available even if optional analytics are declined. Their retention depends on the session and provider configuration.</p>
    <h2 className="mt-8 text-xl font-semibold text-ink">Optional analytics</h2>
    <p className="mt-3 leading-relaxed text-muted">The web application offers optional Vercel Web Analytics on the public homepage. Vercel describes this service as cookieless; it processes technical and page-view information for aggregate statistics. Optional analytics are disabled unless you accept them. Private medication, journal and account pages are excluded from the permitted analytics routes.</p>
    <h2 className="mt-8 text-xl font-semibold text-ink">Your preferences</h2>
    <p className="mt-3 leading-relaxed text-muted">The web application stores your analytics choice in browser local storage under medmoods-analytics-consent-v1. This setting is specific to your browser and device. You can change or withdraw your choice from Privacy settings on the web application homepage. Clearing browser storage removes the preference. A Global Privacy Control signal disables optional analytics.</p>
    <p className="mt-3 leading-relaxed text-muted">The marketing website does not currently include optional analytics in its application code. We do not use advertising cookies or behavioral advertising trackers. We do not use your medication information for advertising.</p>
    <h2 className="mt-8 text-xl font-semibold text-ink">Embedded video</h2>
    <p className="mt-3 leading-relaxed text-muted">The walkthrough loads YouTube only after you choose to load it. YouTube then receives information necessary to connect to and play the video under its own privacy policy. You can also read the transcript on the marketing website.</p>
    <h2 className="mt-8 text-xl font-semibold text-ink">More information</h2>
    <p className="mt-3 leading-relaxed text-muted">See our <Link className="underline text-primary-dark" href="/privacy">Privacy Policy</Link> for data processing details, rights and contact information. Visit <a className="underline text-primary-dark" href="https://app.medmoods.com/#privacy-settings">Privacy settings</a> to manage optional analytics preferences, or email <a className="underline text-primary-dark" href="mailto:care@medmoods.com">care@medmoods.com</a> with questions.</p>
  </main><Footer/></>;
}
