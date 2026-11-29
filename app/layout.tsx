import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const description = "A sample triage board for client error signals: a time window, status counts and the signal trail. No live data.";

const SOCIAL_CARD = socialCard("https://error-logs.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Error Logs | Bookchaowalit",
  description,
  authors: [{ name: "Bookchaowalit", url: "https://bookchaowalit.com" }],
  metadataBase: new URL("https://error-logs.bookchaowalit.com"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://error-logs.bookchaowalit.com", title: "Error Logs | Bookchaowalit", description, siteName: "Bookchaowalit", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
