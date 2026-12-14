import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Explore Agency — Growth, without the guesswork.", template: "%s | Explore Agency" },
  description: "Explore Agency connects paid media, website conversion, SEO and AI consulting to help service businesses grow.",
  openGraph: {
    title: "Explore Agency — Growth, without the guesswork.",
    description: "Strategy, systems and execution for businesses ready to grow with clarity.",
    siteName: "Explore Agency",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Agency — Growth, without the guesswork.",
    description: "Strategy, systems and execution for businesses ready to grow with clarity."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
