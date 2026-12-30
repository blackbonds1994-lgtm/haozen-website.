
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "HAOZEN | Premium Pet Accessories & Equipment";

const siteDescription =
  "Discover HAOZEN premium-quality pet accessories and equipment, including grooming vacuums, dog grooming tools and cat accessories. Affordable prices with shipping across the USA and Canada.";
const socialImage = {
  url: "/products/HEADER.jpg",
  width: 1200,
  height: 800,
  alt: "A dog and cat beside HAOZEN pet grooming equipment",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hoazen.store"),

  verification: {
    google: "Bn3zDX-36kcZlDVVvmWuBmgViT7BwPaYAWHMixyC2o0",
  },

  title: {
    default: siteTitle,
    template: "%s | HAOZEN",
  },

  description: siteDescription,

  applicationName: "HAOZEN",

  keywords: [
    "HAOZEN",
    "pet grooming vacuum",
    "dog grooming equipment",
    "cat grooming accessories",
    "pet grooming kit",
    "pet hair removal tools",
    "dog grooming brushes",
    "pet dematting comb",
    "pet grooming scissors",
    "pet hair dryer",
    "pet grooming accessories",
  ],

  alternates: {
    canonical: "https://hoazen.store/",
  },

  openGraph: {
    type: "website",
    url: "https://hoazen.store/",
    siteName: "HAOZEN",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HAOZEN",
  url: "https://hoazen.store",
  logo: "https://hoazen.store/products/HEADER.jpg",
  description:
    "HAOZEN offers premium-quality, affordable pet accessories and equipment.",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "HAOZEN",
  url: "https://hoazen.store",
  publisher: {
    "@type": "Organization",
    name: "HAOZEN",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
