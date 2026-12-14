import type { Metadata } from "next";
import "./globals.css";

const siteUrl = new URL("https://contractmeetings.com");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "ContractMeetings — Growth, without the guesswork.", template: "%s | ContractMeetings" },
  description: "ContractMeetings connects paid media, website conversion, SEO and AI consulting to help service businesses grow.",
  openGraph: {
    title: "ContractMeetings — Growth, without the guesswork.",
    description: "Strategy, systems and execution for businesses ready to grow with clarity.",
    siteName: "ContractMeetings",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ContractMeetings — Growth, without the guesswork.",
    description: "Strategy, systems and execution for businesses ready to grow with clarity."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
