"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { blogDatabase } from "@/lib/blog-db";
import type { Article } from "../articles";

import { cookieName, editorDatabase } from "./editor";

export async function signInEditor(form: FormData) {
  const database = blogDatabase();
  if (!database) redirect("/blog/studio?status=setup");
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const { data, error } = await database.auth.signInWithPassword({ email, password });
  if (error || !data.session || !data.user) redirect("/blog/studio?status=denied");
  const client = blogDatabase(data.session.access_token);
  const member = await client?.from("insight_editors").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (member?.error || !member?.data) redirect("/blog/studio?status=denied");
  (await cookies()).set(cookieName, data.session.access_token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    path: "/", maxAge: data.session.expires_in,
  });
  redirect("/blog/studio");
}

export async function signOutEditor() {
  (await cookies()).delete(cookieName);
  redirect("/blog/studio");
}

function readArticle(form: FormData): Article {
  const value = (name: string) => String(form.get(name) ?? "").trim();
  const slug = value("slug");
  const title = value("title");
  const description = value("description");
  const category = value("category");
  const sourceLabel = value("sourceLabel");
  const sourceUrl = value("sourceUrl");
  const body = value("body");
  const image = value("image");
  const imageAlt = value("imageAlt");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 || ["studio", "editorial"].includes(slug)) throw new Error("Invalid slug");
  if (!title || title.length > 120 || !description || description.length > 240 || !category || category.length > 60 || !body.startsWith("## ") || body.length > 30000) throw new Error("Invalid article fields");
  if (!sourceLabel || sourceLabel.length > 150 || !/^(https:\/\/[^\s]+|\/(?!\/)[a-z0-9/-]+)$/i.test(sourceUrl) || sourceUrl.includes("\\")) throw new Error("Invalid source");
  if (image && (!/^\/[a-z0-9/_-]+\.(jpg|jpeg|png|webp)$/i.test(image) || !imageAlt || imageAlt.length > 200)) throw new Error("Invalid image");
  const sections = body.split(/^## /m).slice(1).map((part) => {
    const [heading, ...lines] = part.trim().split("\n");
    return { heading: heading.trim(), paragraphs: lines.join("\n").trim().split(/\n\s*\n/).filter(Boolean) };
  });
  if (sections.some(({ heading, paragraphs }) => !heading || !paragraphs.length)) throw new Error("Missing section text");

  return { slug, title, description, category, sections, source: { label: sourceLabel, href: sourceUrl }, image: image || undefined, imageAlt: imageAlt || undefined };
}

export async function saveArticle(form: FormData) {
  const database = await editorDatabase();
  if (!database) redirect("/blog/studio?status=denied");

  let article: Article;
  const action = form.get("action");
  let publishAt = new Date();
  try {
    article = readArticle(form);
    if (action === "schedule") {
      publishAt = new Date(`${String(form.get("scheduleAt") ?? "")}:00Z`);
      if (!Number.isFinite(publishAt.getTime()) || publishAt <= new Date()) throw new Error("Invalid schedule");
    }
  } catch {
    redirect("/blog/studio?status=invalid");
  }

  const saved = await database.from("insight_drafts").upsert({ slug: article.slug, article, updated_at: new Date().toISOString() });
  if (saved.error) redirect("/blog/studio?status=error");
  if (action === "schedule" || action === "publish") {
    const result = await database.from("insight_editions").insert({
      slug: article.slug, article, publish_at: publishAt.toISOString(),
    });
    if (result.error) redirect(`/blog/studio?slug=${article.slug}&status=error`);
    revalidatePath("/blog");
    revalidatePath(`/blog/${article.slug}`);
    revalidatePath("/sitemap.xml");
  }
  const status = action === "schedule" ? "scheduled" : action === "publish" ? "published" : "saved";
  redirect(`/blog/studio?slug=${article.slug}&status=${status}`);
}

export async function cancelSchedule(form: FormData) {
  const database = await editorDatabase();
  if (!database) redirect("/blog/studio?status=denied");
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) redirect("/blog/studio?status=invalid");
  const { data, error } = await database.from("insight_editions").delete().eq("id", id)
    .gt("publish_at", new Date().toISOString()).select("id").maybeSingle();
  redirect(error || !data ? "/blog/studio?status=error" : "/blog/studio?status=canceled");
}
