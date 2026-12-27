import Script from "next/script";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { site } from "../lib/posts";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Short Read | Short Answers on Money, AI, Gaming and Health",
    template: "%s | The Short Read"
  },
  description: site.description,
  keywords: [
    "gold rate today",
    "silver price today",
    "ChatGPT vs Gemini vs Claude",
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
    title: "The Short Read",
    description: site.description,
    url: site.url,
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1400",
        width: 1400,
        height: 900,
        alt: "Gold rate today with gold necklace jewellery"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Short Read",
    description: site.description,
    images: [
      "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1400"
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
        <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1295115061334425" crossOrigin="anonymous" strategy="afterInteractive" crossOrigin='anonymous'" crossOrigin='anonymous' crossOrigin="anonymous" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-BHN75VEJ2T" strategy="afterInteractive" crossOrigin='anonymous'" crossOrigin='anonymous' crossOrigin="anonymous" />
        <Script id="google-analytics" strategy="afterInteractive" crossOrigin='anonymous'" crossOrigin='anonymous' crossOrigin="anonymous">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-BHN75VEJ2T');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
