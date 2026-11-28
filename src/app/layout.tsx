import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Schody — Plac Solny 13 | Klubokawiarnia & House",
  description:
    "W poniedziałki improwizacja, we wtorki pub quiz, muzyka na żywo według kalendarza, a w weekendy muzyka House z DJ-ami.",
};

export const viewport: Viewport = {
  themeColor: "#0D0B0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${fraunces.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-[#0D0B0A] text-[#F5EFE6] font-[family-name:var(--font-jakarta)] antialiased">
        {children}
      </body>
    </html>
  );
}
