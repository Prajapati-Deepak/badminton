import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site, siteDescription, siteTitle } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const heading = Funnel_Display({ subsets: ["latin"], variable: "--font-heading" });
const body = Funnel_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${site.academyName ?? site.mentor}` },
  description: siteDescription,
  openGraph: { type: "website", locale: "en_IN", siteName: site.academyName ?? site.mentor, title: siteTitle, description: siteDescription },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#5a34d6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-svh">
        <a href="#main" className="fixed top-3 left-3 z-60 -translate-y-24 rounded-lg bg-night px-4 py-3 font-semibold text-white focus:translate-y-0">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
