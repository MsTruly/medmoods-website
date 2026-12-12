import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  verification: { google: "Cvh8r_Jv-vH4IwNZ55TXBUBmQeWoqaFB_GDFADi3jmk" },
  metadataBase: new URL(siteUrl),
  title: "MedMoods — Medication Experience Platform",
  openGraph: { title: "MedMoods — Real Experiences. Real People.", description: "Track medication experiences, share anonymously with the community and prepare for doctor visits. Available on web and Android.", url: siteUrl, siteName: "MedMoods", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MedMoods — Real Experiences. Real People." }] },
  twitter: { card: "summary_large_image", title: "MedMoods — Medication Experience Platform", description: "Track, share and reflect on medication experiences. Available on web and Android.", images: ["/opengraph-image"] },
  description:
    "Track medication experiences, log side effects, share anonymously with the community and prepare for doctor visits. Available on web and Android.",
  icons: {
    icon: { url: "/medmoods-icon-v2-48.png", sizes: "48x48", type: "image/png" },
    shortcut: "/medmoods-icon-v2-48.png",
    apple: { url: "/medmoods-icon-v2-180.png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-mint text-ink antialiased">{children}</body>
    </html>
  );
}
