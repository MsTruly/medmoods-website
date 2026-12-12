export default function Newsletter() {
  const signupUrl = process.env.BLOG_NEWSLETTER_SIGNUP_URL;
  return <section className="rounded-2xl bg-white/10 p-5">
    <h2 className="text-xl font-bold">MedMoods Insights newsletter</h2>
    {signupUrl ? <>
      <p className="mt-2 leading-relaxed text-[#D6EAE6]">Get new guides on medication tracking and preparing for visits.</p>
      <a href={signupUrl} className="mt-4 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-primary-dark">Subscribe by email</a>
    </> : <p className="mt-2 leading-relaxed text-[#D6EAE6]">Email signup is coming soon.</p>}
  </section>;
}
