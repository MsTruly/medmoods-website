import type { Metadata } from "next";
import Link from "next/link";
import { articles, draftArticles, type Article } from "../articles";
import { cancelSchedule, saveArticle, signInEditor, signOutEditor } from "./actions";
import { editorDatabase } from "./editor";

export const metadata: Metadata = { title: "MedMoods Insights Studio", robots: { index: false, follow: false } };
const fieldClass = "w-full rounded-lg border border-primary/25 p-2.5 font-normal";

export default async function Studio({ searchParams }: { searchParams: Promise<{ status?: string; slug?: string }> }) {
  const { status, slug } = await searchParams;
  const database = await editorDatabase();
  if (!database) return <main className="mx-auto max-w-lg space-y-5 px-6 py-14">
    <Link href="/blog" className="underline">MedMoods Insights</Link>
    <h1 className="text-3xl font-bold">Editorial studio</h1>
    {status && <p role="status">{status === "setup" ? "Editorial access has not been configured yet." : "Sign in with an authorized editor account."}</p>}
    <form action={signInEditor} className="grid gap-4">
      <label className="grid gap-2 font-semibold">Email<input name="email" type="email" autoComplete="username" className={fieldClass} required /></label>
      <label className="grid gap-2 font-semibold">Password<input name="password" type="password" autoComplete="current-password" className={fieldClass} required /></label>
      <button className="rounded-lg bg-primary-dark p-3 font-semibold text-white">Sign in</button>
    </form>
  </main>;

  const drafts = await database.from("insight_drafts").select("slug, article").order("updated_at", { ascending: false });
  const scheduled = await database.from("insight_editions").select("id, slug, publish_at").gt("publish_at", new Date().toISOString()).order("publish_at");
  const savedDrafts = (drafts.data ?? []).map((row) => row.article as Article);
  const choices = [...new Map([...articles, ...draftArticles, ...savedDrafts].map((article) => [article.slug, article])).values()];
  const article = choices.find((entry) => entry.slug === slug);
  const body = article?.sections.map(({ heading, paragraphs }) => `## ${heading}\n\n${paragraphs.join("\n\n")}`).join("\n\n");
  const labels: Record<string, string> = {
    canceled: "Schedule canceled.", saved: "Draft saved.", scheduled: "Edition scheduled.", published: "Edition published.", error: "Part of the update could not be saved.",
    invalid: "Check the article fields and choose a future UTC time when scheduling.",
  };
  return <main className="mx-auto max-w-6xl px-6 py-12">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold">Editorial studio</h1>
      <form action={signOutEditor}><button className="underline">Sign out</button></form>
    </div>
    {status && labels[status] && <p role="status" className="mt-4">{labels[status]}</p>}
    <div className="mt-8 grid gap-8 md:grid-cols-[1fr_2fr]">
      <aside className="space-y-3">
        <Link href="/blog/studio" className="font-semibold underline">New article</Link>
        {(scheduled.data ?? []).length > 0 && <section className="space-y-2 rounded-lg bg-white p-3">
          <h2 className="font-bold">Scheduled editions</h2>
          {(scheduled.data ?? []).map((edition) => <form key={edition.id} action={cancelSchedule} className="text-sm">
            <input type="hidden" name="id" value={edition.id} />
            <p className="break-words">{edition.slug}</p>
            <time dateTime={edition.publish_at}>{new Date(edition.publish_at).toISOString().slice(0, 16).replace("T", " ")} UTC</time>
            <button className="ml-2 underline">Cancel schedule</button>
          </form>)}
        </section>}
        {choices.map((entry) => <p key={entry.slug}><Link href={`/blog/studio?slug=${entry.slug}`} className="underline">{entry.title}</Link></p>)}
      </aside>
      <form key={slug ?? "new"} action={saveArticle} className="grid gap-4 rounded-xl bg-white p-5">
        <label className="grid gap-1 font-semibold">Title<input name="title" className={fieldClass} defaultValue={article?.title} maxLength={120} required /></label>
        <label className="grid gap-1 font-semibold">URL slug<input name="slug" className={fieldClass} defaultValue={article?.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} readOnly={Boolean(article)} required /></label>
        <label className="grid gap-1 font-semibold">Description<input name="description" className={fieldClass} defaultValue={article?.description} maxLength={240} required /></label>
        <label className="grid gap-1 font-semibold">Topic<input name="category" className={fieldClass} defaultValue={article?.category} maxLength={60} required /></label>
        <label className="grid gap-1 font-semibold">Article body <span className="text-sm font-normal">Start section headings with ##. Separate paragraphs with a blank line.</span><textarea name="body" className={fieldClass} rows={14} defaultValue={body} maxLength={30000} required /></label>
        <label className="grid gap-1 font-semibold">Source name<input name="sourceLabel" className={fieldClass} defaultValue={article?.source.label} required /></label>
        <label className="grid gap-1 font-semibold">Source URL<input name="sourceUrl" className={fieldClass} defaultValue={article?.source.href} required /></label>
        <label className="grid gap-1 font-semibold">Optional site image path<input name="image" className={fieldClass} defaultValue={article?.image} /></label>
        <label className="grid gap-1 font-semibold">Image description<input name="imageAlt" className={fieldClass} defaultValue={article?.imageAlt} /></label>
        <label className="grid gap-1 font-semibold">Scheduled time (UTC)<input name="scheduleAt" type="datetime-local" className={fieldClass} /></label>
        <div className="flex flex-wrap gap-3">
          <button name="action" value="draft" className="rounded-lg border border-primary-dark px-4 py-2">Save draft</button>
          <button name="action" value="schedule" className="rounded-lg border border-primary-dark px-4 py-2">Schedule</button>
          <button name="action" value="publish" className="rounded-lg bg-primary-dark px-4 py-2 text-white">Publish now</button>
        </div>
      </form>
    </div>
  </main>;
}
