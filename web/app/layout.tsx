import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/config";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VisionixAI — camera occupancy zones",
    template: "%s · VisionixAI",
  },
  description:
    "VisionixAI splits a camera frame into zones and marks each zone occupied or empty. The project site runs on the web. Detection runs locally with OpenCV and YOLOv8.",
  keywords: [
    "VisionixAI",
    "occupancy detection",
    "computer vision",
    "YOLOv8",
    "OpenCV",
    "zone grid",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "VisionixAI — camera occupancy zones",
    description:
      "A college project that marks room zones occupied or empty from a camera feed. The website does not run the vision pipeline.",
    url: siteUrl,
    siteName: "VisionixAI",
    images: [
      {
        url: "/visionixai.webp",
        width: 1200,
        height: 630,
        alt: "VisionixAI project site",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionixAI — camera occupancy zones",
    description:
      "Camera-based occupancy zones. Local OpenCV and YOLOv8 pipeline, with a Next.js project site.",
    images: ["/visionixai.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="theme-color" content="#09090b" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#09090b] font-sans text-zinc-100 antialiased`}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
