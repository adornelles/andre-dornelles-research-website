import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { HERO_IMAGE_PATH, OG_IMAGE_URL, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "André Zuanazzi Dornelles, PhD",
    template: "%s | André Zuanazzi Dornelles",
  },
  description:
    "Data science and AI researcher specialising in systemic risk, transdisciplinary and translational research, and decision support under uncertainty.",
  applicationName: "André Zuanazzi Dornelles — Research Portfolio",
  authors: [{ name: "André Zuanazzi Dornelles" }],
  icons: { icon: `${SITE_URL}/favicon.svg` },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
    url: SITE_URL,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "André Zuanazzi Dornelles — Making complex systems legible for action." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
    images: [OG_IMAGE_URL],
  },
};

export const viewport = {
  themeColor: "#020405",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const bodyStyle = {
    "--hero-image": `url("${HERO_IMAGE_PATH}")`,
  } as CSSProperties;

  return (
    <html lang="en">
      <body style={bodyStyle}>{children}</body>
    </html>
  );
}
