"use server";

import { blogDatabase } from "@/lib/blog-db";

export async function subscribeToInsights(_previous: string, form: FormData): Promise<string> {
  if (form.get("website")) return "Signup received.";
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (form.get("consent") !== "yes" || email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address and select the consent box.";
  }

  const database = blogDatabase();
  if (!database) return "Signup is temporarily unavailable. Please try again later.";
  const { error } = await database.from("insight_newsletter_subscribers").insert({ email });
  if (error && error.code !== "23505") return "Signup is temporarily unavailable. Please try again later.";
  return "Signup received. Thank you for subscribing.";
}
