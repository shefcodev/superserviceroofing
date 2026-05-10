import type { Metadata } from "next";
import {
  Playfair_Display,
  Domine,
  Sora,
  Libre_Baskerville,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const domine = Domine({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-quote",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Super Service Roofing | Avenal, CA",
    template: "%s | Super Service Roofing",
  },
  description:
    "Family-owned roofing experts serving Avenal, Visalia & Central Valley. Roof installation, repair, replacement & 24/7 emergency service. Licensed & insured. 5.0★ rated.",
  keywords: [
    "roofing Avenal CA",
    "roof repair Visalia",
    "roof replacement Central Valley",
    "emergency roofing California",
    "Super Service Roofing",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${domine.variable} ${sora.variable} ${libreBaskerville.variable}`}
    >
      <body className="grain bg-surface-base text-on-surface antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
