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
  "I make the data AI models learn from, the evals that test them, and the systems that produce both.";

export const metadata: Metadata = {
  metadataBase: new URL("https://trevor-nichols.com"),
  title: "Trevor Nichols",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Trevor Nichols",
    description,
    url: "/",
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
