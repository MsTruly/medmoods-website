import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact & Support — MedMoods",
  description: "Contact MedMoods support for account, privacy and product questions.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "https://www.medmoods.com/contact", description: "Contact MedMoods support for account, privacy and product questions." },
};

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <main className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-semibold text-ink">Contact & Support</h1>

          <section className="mt-8 rounded-2xl border-2 border-primary/30 bg-mint/40 p-6" aria-labelledby="delete-account-help">
            <h2 id="delete-account-help" className="text-xl font-semibold text-ink">Delete your account or data</h2>
            <ol className="mt-3 space-y-2 text-muted leading-relaxed list-decimal pl-5">
              <li>Sign in at <a href="https://app.medmoods.com/profile" className="text-primary hover:underline">app.medmoods.com/profile</a>. You can download your data there before deleting it.</li>
              <li>Open <strong>Delete account</strong>, read the billing notice, type <strong>DELETE</strong>, and confirm. The next Android release also has <strong>Settings → Delete account</strong>.</li>
              <li>If you cannot sign in or want help deleting only particular records, email <a href="mailto:care@medmoods.com?subject=Data%20deletion%20request" className="text-primary hover:underline">care@medmoods.com</a> with the subject “Data deletion request.” We will verify that the request is yours.</li>
            </ol>
            <p className="mt-4 text-muted leading-relaxed">
              Deleting a MedMoods account does not, by itself, cancel Google Play billing. Our deletion service checks for a Google Play subscription and cancels renewal before removing the account. It also cancels MedMoods Stripe web subscriptions. If cancellation cannot be verified, automated deletion stops and you can contact us. You can check or manage a Play subscription in <a href="https://play.google.com/store/account/subscriptions?package=com.medmoods.app" className="text-primary hover:underline">Google Play subscriptions</a>.
            </p>
            <p className="mt-3 text-muted leading-relaxed">
              Successful account deletion removes your MedMoods login, medication cards, doses, side effects, moods, journal entries, reminders, community posts, and Care Partner access from our active systems. A hashed Play purchase reference and former account identifier may be kept for about 30 days after a remaining paid period ends to prevent the purchase being restored into another account. Provider backups follow their retention schedules; Google and Stripe may keep payment records under their own policies and legal duties. See our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link> for details.
            </p>
          </section>

          <h2 className="mt-10 text-xl font-semibold text-ink">Get in Touch</h2>
          <p className="mt-3 text-muted leading-relaxed">
            We'd love to hear from you — whether you have a question,
            feedback, or need help with your account.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Email Support</h2>
          <p className="mt-3 text-muted leading-relaxed">
            For any questions or support requests, email us at{" "}
            <a href="mailto:care@medmoods.com" className="text-primary hover:underline">
              care@medmoods.com
            </a>
            . We aim to respond within 24-48 hours.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Common Questions</h2>
          <p className="mt-3 text-muted leading-relaxed">
            Looking for answers? Check our{" "}
            <Link href="/faq" className="text-primary hover:underline">
              FAQ & Help
            </Link>{" "}
            page for the most frequently asked questions.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Report a Problem</h2>
          <p className="mt-3 text-muted leading-relaxed">
            If you're experiencing a bug or technical issue with the app,
            please include:
          </p>
          <ul className="mt-3 space-y-2 text-muted leading-relaxed list-disc pl-5 marker:text-primary">
            <li>A description of what happened</li>
            <li>What device and operating system you're using</li>
            <li>Any screenshots that might help</li>
          </ul>
          <p className="mt-3 text-muted leading-relaxed">
            Send these details to{" "}
            <a href="mailto:care@medmoods.com" className="text-primary hover:underline">
              care@medmoods.com
            </a>{" "}
            and we'll look into it.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-ink">Community Guidelines</h2>
          <p className="mt-3 text-muted leading-relaxed">
            If you'd like to report content that violates our community
            standards, you can flag any post directly in the app using the
            flag icon. You can also review our{" "}
            <Link href="/community-guidelines" className="text-primary hover:underline">
              Community Guidelines
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
