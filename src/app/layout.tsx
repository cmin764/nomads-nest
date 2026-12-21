import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ReducedMotionConfig from "@/components/motion-config";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";

// Self-hosted (Fontsource) so builds never depend on a Google Fonts download, which has failed CI and Vercel.
// next/font/local only accepts literal values, so each file is spelled out.
const raleway = localFont({
  variable: "--font-body",
  src: [
    { path: "../../node_modules/@fontsource/raleway/files/raleway-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/raleway/files/raleway-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/raleway/files/raleway-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
});

const cormorant = localFont({
  variable: "--font-heading-var",
  src: [
    { path: "../../node_modules/@fontsource/cormorant/files/cormorant-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant/files/cormorant-latin-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../../node_modules/@fontsource/cormorant/files/cormorant-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant/files/cormorant-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Nomad's Nest",
    default: "Nomad's Nest: Ayia Napa, Cyprus",
  },
  description: "A thoughtfully designed apartment 10 minutes from the city centre and 20 minutes from the beach.",
  openGraph: {
    images: ["/images/logo-nn-gold-crop.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('nn-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var r=t==='light'?'light':t==='dark'?'dark':d?'dark':'light';document.documentElement.setAttribute('data-theme',r);})();` }} />
      </head>
      <body className={`${raleway.variable} ${cormorant.variable} antialiased font-sans`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:top-4 focus:left-4 focus:rounded focus:bg-background focus:text-foreground"
        >
          Skip to content
        </a>
        <ReducedMotionConfig>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </ReducedMotionConfig>
        <Analytics />
      </body>
    </html>
  );
}
