import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explore Agency — Growth, without the guesswork.",
  description: "Explore Agency connects paid media, website conversion, SEO and AI consulting to help service businesses grow.",\n  openGraph: { title: "Explore Agency — Growth, without the guesswork.", description: "Strategy, systems and execution for businesses ready to grow with clarity.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
