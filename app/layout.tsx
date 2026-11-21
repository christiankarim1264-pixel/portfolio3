import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Christian Karim | Full-Stack Software Engineer";
const description = "Full-stack developer and U.S. Marine Corps veteran. Explore my interactive 3D office to see my projects, resume and certificates, or play chess against my bot.";

export const metadata: Metadata = {
  // The site's real address, so link previews can find the preview image (app/opengraph-image.png).
  // Vercel fills in VERCEL_PROJECT_PRODUCTION_URL with the live address; on my computer it's localhost.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title,
  description,
  // the card shown when the link is pasted into LinkedIn, iMessage, Slack, Discord...
  openGraph: { title, description, type: "website", siteName: "Christian Karim" },
  // X/Twitter: show the big picture card instead of a small square
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
