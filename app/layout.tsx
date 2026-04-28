import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://prince-gola.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Prince Gola — Senior Software Engineer",
  description:
    "Senior Backend Engineer building scalable distributed systems. 50% cost reduction, 70% performance gains, 100K+ users across 300+ enterprises.",
  keywords: [
    "Senior Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Node.js",
    "TypeScript",
    "AWS",
    "Redis",
    "Elasticsearch",
    "SAML",
    "SSO",
    "Kafka",
    "Prince Gola",
  ],
  authors: [{ name: "Prince Gola" }],
  creator: "Prince Gola",
  openGraph: {
    title: "Prince Gola — Senior Software Engineer",
    description:
      "Backend & Distributed Systems · 5.5+ yrs · 100K+ users · 300+ enterprise customers · 50% infra cost reduced · 70% performance gained",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Gola — Senior Software Engineer",
    description:
      "Backend & Distributed Systems · 5.5+ yrs · 100K+ users · 300+ enterprise customers",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
