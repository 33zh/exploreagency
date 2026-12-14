import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explore Agency — Growth, without the guesswork.",
  description: "A modern growth partner for ambitious service businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
