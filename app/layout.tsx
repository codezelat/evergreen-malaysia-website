import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { companyDescription, companyName, siteOrigin, tradeImage } from "@/lib/company";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
  weight: "100 900",
  style: "normal",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: companyName,
  authors: [{ name: companyName }],
  creator: companyName,
  publisher: companyName,
  category: "International trade",
  manifest: "/manifest.webmanifest",
  title: {
    default: `${companyName} | Export & Trade Liaison`,
    template: `%s | ${companyName}`,
  },
  description: companyDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "/",
    siteName: companyName,
    title: `${companyName} | Export & Trade Liaison`,
    description: companyDescription,
    images: [
      {
        url: tradeImage.src,
        width: tradeImage.width,
        height: tradeImage.height,
        alt: tradeImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: companyName,
    description: companyDescription,
    images: [tradeImage.src],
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
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111b15",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-MY">
      <body className={`${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
