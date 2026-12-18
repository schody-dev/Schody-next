import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Schody — Plac Solny 13 | Klubokawiarnia & House",
  description:
    "W poniedziałki improwizacja, we wtorki pub quiz, muzyka na żywo według kalendarza, a w weekendy muzyka House z DJ-ami.",
};

export const viewport: Viewport = {
  themeColor: "#14231B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${fraunces.variable} ${jost.variable} scroll-smooth`}>
      <body className="grain text-[#F3E9D2] font-[family-name:var(--font-jost)] antialiased">
        {children}
      </body>
    </html>
  );
}
