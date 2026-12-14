import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col items-center justify-between gap-6 text-center sm:px-6 md:flex-row md:gap-4 md:text-left">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} MedMoods. All rights reserved.
        </p>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm md:justify-end">
          <Link href="/features" className="text-muted hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="/about" className="text-muted hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/blog" className="text-muted hover:text-primary transition-colors">
            MedMoods Insights
          </Link>
          <Link href="/terms" className="text-muted hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-muted hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/cookies" className="text-muted hover:text-primary transition-colors">
            Cookie Policy
          </Link>
          <Link href="/community-guidelines" className="text-muted hover:text-primary transition-colors">
            Community Guidelines
          </Link>
          <Link href="/faq" className="text-muted hover:text-primary transition-colors">
            FAQ & Help
          </Link>
          <Link href="/contact" className="text-muted hover:text-primary transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
