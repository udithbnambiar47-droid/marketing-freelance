import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { BRAND_FULL, SITE_URL } from "@/lib/site";
import "./globals.css";

const title = `${BRAND_FULL} | Marketing, powered by intelligence`;
const description =
  "We build AI-powered marketing systems that help businesses understand customers, automate campaigns and accelerate growth.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: BRAND_FULL },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#020617", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="button-sm sr-only rounded-lg bg-slate-100 px-3 py-2 text-slate-950 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
