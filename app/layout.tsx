import type { Metadata, Viewport } from "next";
import { Spectral } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
  variable: "--font-spectral",
});

const description =
  "I’m Trevor, a CPA turned software engineer. I work in human data at SpaceXSI (formerly xAI) and build tools that turn expert judgment into training data and evaluations.";

const origin = process.env.PAGES_ORIGIN || "https://trevor-nichols.com";
const home = new URL(`${process.env.PAGES_BASE_PATH || ""}/`, origin);

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Trevor Nichols",
  description,
  alternates: { canonical: home.href },
  openGraph: {
    title: "Trevor Nichols",
    description,
    url: home,
    siteName: "Trevor Nichols",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={spectral.variable}>
      <body>{children}</body>
    </html>
  );
}
