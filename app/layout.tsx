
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
    default: "HAOZEN | Premium Pet Grooming & Hair Care",
    template: "%s | HAOZEN",
  },

  description:
    "Discover HAOZEN premium pet grooming and hair care products. Explore innovative grooming solutions, pet care equipment and accessories.",

  applicationName: "HAOZEN",

  keywords: [
    "HAOZEN",
    "premium pet grooming",
    "pet grooming products",
    "pet hair care",
    "dog grooming equipment",
    "pet grooming accessories",
    "professional pet care",
  ],

  alternates: {
    canonical: "https://hoazen.store/",
  },

  openGraph: {
    type: "website",
    url: "https://hoazen.store/",
    siteName: "HAOZEN",
    title: "HAOZEN | Premium Pet Grooming & Hair Care",
    description:
      "Explore premium pet grooming products, hair care solutions and accessories from HAOZEN.",
    locale: "en",
  },

  twitter: {
    card: "summary_large_image",
    title: "HAOZEN | Premium Pet Grooming & Hair Care",
    description:
      "Discover premium pet grooming products and hair care solutions from HAOZEN.",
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
