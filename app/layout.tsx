import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedMoods — Medication Experiences, Wellness & Support",
  description:
    "Track medications, experiences, reminders, and wellness. Share what matters. Stay in control.",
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
