"use client";

import { useActionState } from "react";
import Link from "next/link";
import { subscribeToInsights } from "./newsletter-action";

export default function Newsletter() {
  const [message, submit, pending] = useActionState(subscribeToInsights, "");
  return <section className="rounded-2xl bg-white/10 p-5">
    <h2 className="text-xl font-bold">MedMoods Insights newsletter</h2>
    <p className="mt-2 leading-relaxed text-[#D6EAE6]">Get new guides on medication tracking and preparing for visits.</p>
    <form action={submit} className="mt-4 grid gap-3">
      <label className="grid gap-1 text-sm font-semibold">Email address
        <input name="email" type="email" autoComplete="email" required maxLength={254} className="w-full rounded-lg bg-white p-2.5 font-normal text-ink" />
      </label>
      <label className="hidden">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="flex items-start gap-2 text-sm text-[#D6EAE6]">
        <input name="consent" type="checkbox" value="yes" required className="mt-1" />
        <span>I agree to receive MedMoods Insights emails. Read our <Link href="/privacy" className="underline">privacy policy</Link>.</span>
      </label>
      <button disabled={pending} className="justify-self-start rounded-xl bg-white px-5 py-2.5 font-semibold text-primary-dark disabled:opacity-60">{pending ? "Subscribing…" : "Subscribe"}</button>
      {message && <p role="status" className="text-sm text-[#D6EAE6]">{message}</p>}
    </form>
  </section>;
}
