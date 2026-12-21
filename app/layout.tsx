import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { hasResume } from "@/lib/resume";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Toaster } from "@/components/ui/Toaster";
import { Cursor } from "@/components/ui/Cursor";
import { BootSequence } from "@/components/ui/BootSequence";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const display = localFont({
  src: "./fonts/unbounded-latin-wght-normal.woff2",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
  preload: true,
});

const sans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Aditya Ranjan | AI/ML Engineer",
    template: "%s | Aditya Ranjan",
  },
  description: site.description,
  applicationName: "Aditya Ranjan",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Aditya Ranjan",
    "AI/ML Engineer",
    "Machine Learning",
    "RAG",
    "LLM",
    "Liquid Neural Networks",
    "NLP",
    "SOA University",
    "ITER",
    "Bhubaneswar",
    "AI internship",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Aditya Ranjan",
    title: "Aditya Ranjan | AI/ML Engineer",
    description: site.description,
    locale: "en_IN",
    firstName: "Aditya",
    lastName: "Ranjan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Ranjan | AI/ML Engineer",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark light",
};

/**
 * Runs before first paint: theme, js flag, and the once-per-session boot overlay.
 * Kept tiny and inline so there is no flash of the wrong theme.
 */
const headScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('ar-theme')==='paper')d.dataset.theme='paper'}catch(e){}try{if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('ar-boot')){d.dataset.boot='1';sessionStorage.setItem('ar-boot','1')}}catch(e){}})()`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/aditya-ranjan.jpg`,
  jobTitle: site.title,
  description: site.description,
  homeLocation: { "@type": "Place", name: `${site.location.from}, India` },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Siksha 'O' Anusandhan University (ITER)",
  },
  knowsLanguage: site.languages,
  knowsAbout: ["Machine Learning", "Retrieval-Augmented Generation", "Large Language Models", "NLP", "Liquid Neural Networks", "Time-series forecasting", "Knowledge graphs"],
  sameAs: [site.socials.github, site.socials.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const resume = hasResume();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </head>
      <body className="bg-grid grain flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-md bg-text px-4 py-2 text-sm font-medium text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <BootSequence />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CommandPalette hasResume={resume} />
        <Toaster />
        <Cursor />
        <SmoothScroll />
      </body>
    </html>
  );
}
