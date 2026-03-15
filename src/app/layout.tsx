import type { Metadata } from "next";
import { Geist, Geist_Mono, Anton, Playfair_Display } from "next/font/google";
import "./globals.css";
import { metadata as seoMetadata } from "@/seo/metadata";
import { personJsonLd, websiteJsonLd } from "@/seo/jsonld";
import CustomCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = seoMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${playfair.variable}`}>
        <LenisProvider>
          <CustomCursor>
            {children}
          </CustomCursor>
        </LenisProvider>
      </body>
    </html>
  );
}

