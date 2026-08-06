import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "André Zuanazzi Dornelles, PhD",
    template: "%s | André Zuanazzi Dornelles",
  },
  description:
    "Data science and AI researcher specialising in systemic risk, transdisciplinary and translational research, and decision support under uncertainty.",
  applicationName: "André Zuanazzi Dornelles — Research Portfolio",
  authors: [{ name: "André Zuanazzi Dornelles" }],
  openGraph: {
    type: "website",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
  },
  twitter: {
    card: "summary",
    title: "André Zuanazzi Dornelles, PhD",
    description:
      "Data science and AI for complex systems and decisions under uncertainty.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
