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

const siteTitle = "Premium Pet Grooming Products | HAOZEN";
const siteDescription =
  "Shop HAOZEN premium pet grooming products, pet grooming vacuums, dog and cat grooming equipment, and accessories. We ship to customers in the United States and Canada.";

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
    "HAOZEN online store",
    "premium pet grooming products",
    "pet grooming equipment",
    "dog grooming products",
    "cat grooming products",
    "pet grooming vacuum",
    "pet hair care",
    "pet grooming accessories",
    "professional pet grooming equipment",
    "dog hair care",
    "pet care products",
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

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}