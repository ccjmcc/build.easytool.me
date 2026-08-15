/* eslint-disable @next/next/next-script-for-ga -- Keep Google's GA4 snippet in the document head. */
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://build.easytool.me"),
  title: { default: "BuildCalc — Free Construction & Home Improvement Calculators", template: "%s | BuildCalc" },
  description: "Free construction and home improvement calculators for concrete, gravel, paint, flooring, roofing, landscaping and more.",
  applicationName: "BuildCalc",
  authors: [{ name: "EasyTool.me", url: "https://www.easytool.me" }],
  creator: "EasyTool.me",
  publisher: "EasyTool.me",
  verification: { google: "zr8r0ucl2xl7yH5g5Vf7BRd_FNz2JyyMqT9xQqLt3RU" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "BuildCalc",
    title: "BuildCalc — Measure. Estimate. Build.",
    description: "Practical construction and home improvement calculators for order-ready planning estimates.",
    url: "https://build.easytool.me",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BuildCalc — Measure. Estimate. Build." }],
  },
  twitter: { card: "summary_large_image", title: "BuildCalc — Measure. Estimate. Build.", description: "Free construction and home improvement calculators.", images: ["/og.png"] },
  manifest: "/site.webmanifest",
  category: "construction",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0d2638", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-6TL1L6X367" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-6TL1L6X367');`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
