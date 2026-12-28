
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

export const metadata: Metadata = {
  metadataBase: new URL("https://hoazen.store"),

  verification: {
    google: "Bn3zDX-36kcZlDVVvmWuBmgViT7BwPaYAWHMixyC2o0",
  },

  title: {
    default: "HAOZEN Online Store | Premium Pet Grooming Products",
    template: "%s | HAOZEN",
  },

  description:
    "Discover HAOZEN premium pet grooming products, dog grooming equipment, pet hair care solutions and grooming accessories. Explore our products and order directly through WhatsApp.",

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
    title: "HAOZEN Online Store | Premium Pet Grooming Products",
    description:
      "Explore HAOZEN premium pet grooming products, dog grooming equipment, pet hair care solutions and accessories. Discover our collection and order directly.",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "HAOZEN Online Store | Premium Pet Grooming Products",
    description:
      "Discover HAOZEN pet grooming products, dog grooming equipment, hair care solutions and accessories.",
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
