import Script from "next/script";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { site } from "../lib/posts";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "The Short Read Guides and Clear Answers" },
  description: site.description,
  keywords: [
    "gold rate today",
    "silver price today",
    "ChatGPT Gemini and Claude comparison",
    "best AI for writing",
    "best AI for coding",
    "GTA 6 price",
    "flu symptoms 2026",
    "how to sleep better"
  ],
  authors: [{ name: site.author }],
  creator: site.author,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "The Short Read Guides and Clear Answers",
    description: site.description,
    url: site.url,
    locale: "en_US",
    images: [
      {
        url: "/images/pages/home.webp",
        width: 1600,
        height: 900,
        alt: "The Short Read guides and clear answers"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Short Read Guides and Clear Answers",
    description: site.description,
    images: [
      "/images/pages/home.webp"
    ]
  },
  verification: {
    google: "Urw6Gi8aWWjoV1CwbdNVKY5V-e444lVh6041t6_2ucM"
  },
  other: {
    "google-adsense-account": "ca-pub-1295115061334425"
  },
  category: "Blog"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173f35"
};

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: site.name,
        url: site.url,
        description: site.description
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        description: site.description,
        publisher: { "@type": "Organization", name: site.name }
      }
    ]
  };
  return (
    <html lang="en">
      <body>
        <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1295115061334425" crossOrigin="anonymous" strategy="afterInteractive" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-BHN75VEJ2T" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-BHN75VEJ2T');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
