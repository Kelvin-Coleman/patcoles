import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pat Cole's Local Bar & Snacks | Traditional Ghanaian Taste",
  description: "Fresh, tasty and authentic traditional Ghanaian drinks and snacks in Sebrefo on the Afienya Road. Order for collection, delivery or your special occasion.",
  applicationName: "Pat Cole's Local Bar & Snacks",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}