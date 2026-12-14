import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy — MedMoods",
  description: "Learn how MedMoods handles personal information and medication experience data.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "https://www.medmoods.com/privacy", description: "Learn how MedMoods handles personal information and medication experience data." },
};

const Mail = () => (
  <a href="mailto:care@medmoods.com" className="text-primary hover:underline">
    care@medmoods.com
  </a>
);

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-semibold text-ink">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-muted leading-relaxed">{children}</p>;
}
function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-3 space-y-3 text-muted leading-relaxed list-disc pl-5 marker:text-primary">
      {children}
    </ul>
  );
}
function B({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-ink">{children}</span>;
}

export default function PrivacyPage() {
  return (
    <>
      <NavBar />
      <main className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-semibold text-ink">Privacy Policy</h1>
          <p className="mt-2 text-sm text-muted">Effective date: August 3, 2026</p>
          <p className="mt-1 text-sm text-muted">Last updated: December 14, 2026</p>

          <P>
            This Privacy Policy explains how MedMoods (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
            collects, uses, shares, and protects information when you use the MedMoods app and website
            (the &ldquo;Service&rdquo;). MedMoods is a place to track how your medications make you feel, so much
            of what you enter is <B>health information</B>. We treat all of it as sensitive, whether or not a
            law requires us to.
          </P>

          <div className="mt-8 rounded-2xl border-2 border-primary/30 bg-mint/40 p-6">
            <h2 className="text-xl font-semibold text-ink">The short version</h2>
            <UL>
              <li>We collect only what the Service needs, and you can use the core features without giving us your name or email.</li>
              <li>We <B>never sell</B> your data and we <B>never</B> use your health information for advertising.</li>
              <li>Your private entries (medications, doses, side effects, moods, journal, supplements) are visible only to you and to Care Partners you choose.</li>
              <li>Community posts are shown without your name or any identifier.</li>
              <li>When you scan a medication label or barcode, the photo is read on your own device. It is never uploaded to us and never saved.</li>
              <li>You can request a copy of your data or request account deletion from the web Profile page. See Section 9 for deletion options.</li>
            </UL>
          </div>

          <div className="mt-6 rounded-2xl border-2 border-primary/30 bg-mint/40 p-6">
            <h2 className="text-xl font-semibold text-ink">HIPAA</h2>
            <P>
              MedMoods is a consumer app that you choose to use for yourself. We are not a healthcare provider,
              health plan, or healthcare clearinghouse, and we do not collect or handle your information on behalf
              of one, so HIPAA does not generally apply to MedMoods and we do not claim HIPAA compliance. The
              medications, symptoms, and moods you record are still sensitive health information, and we protect
              them as such. Other health-privacy laws, such as the FTC Health Breach Notification Rule and state
              consumer-health-data laws, may apply, and we follow this policy regardless. Section 10 explains how
              we handle consumer health data.
            </P>
          </div>

          <H2>1. Information We Collect</H2>
          <P><B>Information you give us.</B></P>
          <UL>
            <li><B>Account details:</B> your email address and password (stored only as a secure hash), or account information provided through Google sign-in, which may include your email, name, and profile image. Anonymous accounts have no email until you link one.</li>
            <li><B>Health information you record:</B> medications, doses and dose changes, start and stop dates, side effects and their severity, mood check-ins (mood, anxiety, energy, sleep and optional symptom tags), dose and refill reminders, journal entries, supplement logs, and notes.</li>
            <li><B>Community content:</B> posts, comments, reactions, saved posts, and reports you submit.</li>
            <li><B>Care Partner information:</B> the email address of anyone you invite and the notes a Care Partner writes.</li>
            <li><B>Settings:</B> reminder times, time zone, and notification preferences.</li>
            <li><B>Messages to us:</B> anything you send to <Mail />.</li>
          </UL>
          <P><B>Medication label and barcode scans.</B></P>
          <UL>
            <li>On the Add medication page you can choose <B>Take a photo</B> or <B>Choose a photo</B> of a pharmacy label or medicine box instead of typing. Typing is always available.</li>
            <li>The photo is read <B>on your device</B> by text-recognition and barcode-reading software that runs in your browser. The photo is <B>not uploaded</B> to MedMoods or anyone else, and it is <B>not stored</B>. It is discarded as soon as reading finishes.</li>
            <li>What the scan finds (medication name, strength, how often, label directions, and an estimated refill date) is placed into the form for you to check. Nothing is saved until you tap <B>Save medication</B>, and it is then stored like anything else you type.</li>
            <li>If a barcode or a printed National Drug Code (NDC) is found, only that product number is sent to the FDA&rsquo;s public drug database to look up the medication name and strength (Section 4). The number identifies a product, not you.</li>
            <li>MedMoods only uses your camera when you tap <B>Take a photo</B>, and only through your phone&rsquo;s own camera screen. We never access your camera or photo library in the background.</li>
          </UL>
          <P><B>Information collected automatically.</B></P>
          <UL>
            <li><B>Session cookies</B> that keep you signed in (see Section 7).</li>
            <li><B>Basic technical data</B> that our hosting providers log to run and secure the Service, such as IP address, browser type, and error logs.</li>
            <li><B>Browser push subscription details</B> (an endpoint and delivery keys), only if you enable web push. These are used to deliver browser reminders. Android daily reminders are scheduled locally on your device and do not register a push token with us.</li>
            <li><B>Bot-protection signals</B> collected by Cloudflare Turnstile on the sign-in, sign-up, guest and password-reset pages, used only to confirm you&rsquo;re a person and not an automated attack.</li>
            <li><B>Optional aggregate page-traffic statistics</B> from Vercel Analytics on approved public web application pages, only when you accept optional analytics. Vercel describes this service as cookieless.</li>
          </UL>
          <P><B>Payment information.</B> Stripe handles web purchases. Google Play handles Android in-app purchases, and RevenueCat helps us verify their subscription status. We receive billing status, product and transaction references, and the account identifier needed to provide MedMoods+; we do not receive your full payment card number.</P>

          <H2>2. How We Use Information</H2>
          <UL>
            <li>To provide the Service: store your entries, show your history, charts and summaries, and generate your doctor-visit summary.</li>
            <li>To send reminders you turned on (mood check-ins, doses, refills) by email or push notification.</li>
            <li>To show anonymous community statistics, such as how other people felt at the same stage of a medication. These use grouped data and never identify you.</li>
            <li>To moderate community content and keep people safe (Section 5).</li>
            <li>To process MedMoods+ subscriptions.</li>
            <li>To secure the Service, prevent abuse, and fix problems.</li>
            <li>To reply to you when you contact us.</li>
            <li>If you subscribe to MedMoods Insights, we keep your email address and signup date to send the newsletter. You can withdraw consent by contacting <Mail /> or using the unsubscribe link in a newsletter email.</li>
          </UL>
          <P>
            We do <B>not</B> use your health information for advertising, marketing profiles, or selling to anyone.
            Text you choose to publish in the community is sent to moderation providers as described in Section 5.
          </P>

          <H2>3. Who Can See Your Information</H2>
          <UL>
            <li><B>Only you:</B> your medications, doses, side effects, mood check-ins, journal, supplements, reminders, and saved posts.</li>
            <li><B>Care Partners you invite:</B> only the specific medication cards you share with them, until you revoke access.</li>
            <li><B>The community:</B> posts and comments you choose to publish, after they pass moderation. They appear without your name, email, or account ID.</li>
            <li><B>Our service providers</B> (Section 4), only as needed to run the Service.</li>
            <li><B>Authorities,</B> only when the law requires it, or when needed to protect someone&rsquo;s safety.</li>
          </UL>

          <H2>4. Service Providers</H2>
          <P>We use a small number of providers who process data on our behalf and may use it only to provide their service to us:</P>
          <UL>
            <li><B>Supabase</B>: database, authentication, and scheduled tasks (such as reminders). This is where your data is stored.</li>
            <li><B>Vercel</B>: hosts the websites and provides optional cookieless traffic statistics on approved public web application pages.</li>
            <li><B>Stripe</B>: payment processing for MedMoods+ (<a href="https://stripe.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">stripe.com/privacy</a>).</li>
            <li><B>Google Play</B>: processes Android in-app subscriptions and provides purchase status.</li>
            <li><B>RevenueCat</B>: verifies Android purchases and entitlements using a MedMoods account identifier and purchase information. We do not send your medication, mood, or journal entries to RevenueCat.</li>
            <li><B>Brevo</B>: sends account emails (sign-up confirmation, password reset) and the reminder emails you turn on.</li>
            <li><B>Google</B>: optional &ldquo;Continue with Google&rdquo; sign-in. Google may share your email address and basic profile information, such as your name and profile image, with our authentication provider.</li>
            <li><B>OpenAI and Anthropic</B>: automated moderation of text you post publicly (Section 5).</li>
            <li><B>RxNorm (U.S. National Library of Medicine)</B>: medication name search when you type. Only the search term is sent.</li>
            <li><B>openFDA (U.S. Food and Drug Administration)</B>: looks up a medication from the barcode or NDC number found in a scan. Only that product number is sent, never your photo.</li>
            <li><B>jsDelivr</B>: a public content delivery network that supplies the label-reading software to your browser the first time you scan. Like any website, it receives basic technical data such as your IP address, but never your photo or what was read from it.</li>
            <li><B>Cloudflare Turnstile</B>: a privacy-focused &ldquo;verify you&rsquo;re human&rdquo; check on sign-in and sign-up pages that protects accounts from automated attacks (<a href="https://www.cloudflare.com/privacypolicy/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">cloudflare.com/privacypolicy</a>).</li>
            <li><B>Your browser&rsquo;s push service</B> (for example Apple, Google or Mozilla): delivers push notifications if you turn them on. The notification contains only a short reminder message.</li>
          </UL>

          <H2>5. Content Moderation</H2>
          <P>
            Before a post or comment is published, its text is checked by automated tools built on AI models from
            OpenAI and Anthropic, to catch content that breaks our Terms or suggests someone may be at risk of
            harm. Only the text you chose to share publicly is sent, never your name, email, or private entries.
            Content that is flagged may be held for human review.
          </P>

          <H2>6. We Do Not Sell or Share Your Data for Advertising</H2>
          <P>
            We do not sell your personal information or health data, we do not &ldquo;share&rdquo; it for cross-context
            behavioral advertising, and we do not allow advertisers or data brokers to collect it through the
            Service. There are no advertising cookies or trackers in MedMoods.
          </P>

          <H2>7. Cookies and Browser Storage</H2>
          <P>We use essential browser technologies for authentication and security. Optional analytics on approved public web application pages are disabled unless you accept. Your preference is stored in your browser; you can change it in Privacy Settings. We do not use advertising cookies or cross-site behavioral tracking. See our <a href="/cookies" className="text-primary hover:underline">Cookie Policy</a> for details.</P>

          <H2>8. How We Protect Your Data</H2>
          <UL>
            <li>All traffic is encrypted in transit (HTTPS), and data is encrypted at rest by our database provider.</li>
            <li>Database access rules make sure each account can read only its own private records.</li>
            <li>Community posts do not expose any account identifier.</li>
            <li>Access to production systems is limited and protected with strong authentication.</li>
          </UL>
          <P>
            No system is perfectly secure. If we learn of a breach that affects your information, we will notify
            you and any required authorities as the law requires, and without unreasonable delay.
          </P>

          <H2>9. Your Choices and Rights</H2>
          <UL>
            <li><B>Access and download:</B> any signed-in user can download a complete copy of their data (JSON file) or a readable copy they can print or save as PDF, from Profile.</li>
            <li><B>Correct:</B> use the available controls to correct your entries and community content, or contact us if you need help.</li>
            <li><B>Delete:</B> delete individual entries, posts, or comments, or request account deletion from web Profile. Android users can also use the web Profile page or contact us for assistance. Before account deletion, we check Google Play billing through RevenueCat and cancel renewal of an active Play subscription, and we cancel any MedMoods Stripe subscription. Deleting an account alone does not cancel a Google Play subscription. If we cannot verify cancellation, automated deletion stops and you can contact us for help.</li>
            <li><B>Reminders:</B> turn email or push reminders on or off at any time.</li>
            <li><B>Care Partners:</B> revoke a Care Partner&rsquo;s access at any time.</li>
            <li><B>Withdraw consent:</B> you can stop using the Service and delete your data at any time.</li>
          </UL>
          <P>
            Depending on where you live (for example California, Washington, Colorado, Connecticut, Virginia or
            Nevada), you may have additional rights: to know what we collect, to access, correct or delete it, to
            receive a copy, to opt out of sale or targeted advertising (we don&rsquo;t do either), to appeal a
            decision about your request, and to not be discriminated against for using these rights. To make a
            request, use the tools in the app or email <Mail />. We will respond within the time the law requires
            (usually 45 days). We may need to confirm the request comes from the account owner.
          </P>

          <H2>10. Consumer Health Data</H2>
          <P>
            Some state laws, including Washington&rsquo;s My Health My Data Act and Nevada&rsquo;s consumer health data law,
            give extra protection to &ldquo;consumer health data.&rdquo; In MedMoods, this includes the medications, doses,
            side effects, moods, symptoms, reminders and notes you record.
          </P>
          <UL>
            <li><B>What we collect and where it comes from:</B> the health information listed in Section 1. It comes directly from you, or from a Care Partner&rsquo;s notes on a card you shared.</li>
            <li><B>Why:</B> only to provide the features you use (Section 2).</li>
            <li><B>Who we share it with:</B> the service providers in Section 4, to operate the Service, and Care Partners you choose. We do not sell consumer health data.</li>
            <li><B>Consent:</B> we collect it because you choose to enter it. You can withdraw consent by deleting the data or your account.</li>
            <li><B>Your rights:</B> see Section 9. Email <Mail /> with the subject line &ldquo;Health data request.&rdquo;</li>
          </UL>

          <H2>11. How Long We Keep Data</H2>
          <P>
            We keep your MedMoods account data while your account exists. A completed account deletion removes the
            account and associated records from our active systems and requests removal of the associated RevenueCat
            customer record. To prevent a still-valid Google Play purchase from being restored into a different
            MedMoods account after deletion, we keep a hashed purchase reference and the former account identifier
            for about 30 days after that purchase expires, then remove them automatically. Copies in provider backups
            are removed under those providers&rsquo; backup schedules.
            Stripe and Google may retain transaction and payment records under their own legal obligations and
            retention policies. Contact <Mail /> if you need details about a deletion request or remaining records.
          </P>

          <H2>12. Children</H2>
          <P>
            MedMoods is intended for adults ages 18 and over. Google Play displays a separate content rating of Teen (Diverse Content: Discretion Advised; Users Interact, In-App Purchases). This content rating does not change the minimum age to use MedMoods. We do not knowingly collect information from anyone under
            18. If you believe a minor has created an account, contact <Mail /> and we will delete it.
          </P>

          <H2>13. Where Data Is Processed</H2>
          <P>MedMoods is operated from the United States, and your information is stored and processed in the United States.</P>

          <H2>14. Changes to This Policy</H2>
          <P>
            If we make material changes, we will update the date above and notify signed-in users in the app or by
            email before the changes take effect. We will never use health data you already gave us in a new way
            without asking you first.
          </P>

          <H2>15. Contact Us</H2>
          <P>Questions or requests about privacy: <Mail />.</P>
        </div>
      </main>
      <Footer />
    </>
  );
}
