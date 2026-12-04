import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bloom Haven | Botanical Living",
  description: "Handcrafted terrariums, DIY kits and botanical living in Limerick, Ireland.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
