import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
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
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "André Zuanazzi Dornelles — Making complex systems legible for action." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
    images: ["/og.png"],
  },
};

export const viewport = {
  themeColor: "#020405",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
