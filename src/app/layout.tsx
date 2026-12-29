import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — Software Engineer | Mobile & Full-Stack Developer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Abdelrahman Ahmed is a Software Engineer in Egypt building mobile applications, web platforms, backend systems and intelligent software solutions — Flutter, React, Node.js, Django, IoT and machine-learning integration.",
  keywords: [
    "Abdelrahman Ahmed",
    "Software Engineer",
    "Flutter Developer",
    "Full-Stack Developer",
    "Mobile App Development",
    "Egypt",
    "IoT",
    "REST API",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — Software Engineer | Mobile & Full-Stack Developer`,
    description:
      "Engineering ideas into complete software solutions: mobile applications, web platforms, backend systems and intelligent software.",
    images: [
      {
        url: "/images/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Abdelrahman Ahmed — Software Engineer | Mobile & Full-Stack Developer",
  },
],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer`,
    description:
      "Mobile & full-stack software engineer building complete software solutions across mobile, web, backend, databases and connected systems.",
   images: ["/images/og-image.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
