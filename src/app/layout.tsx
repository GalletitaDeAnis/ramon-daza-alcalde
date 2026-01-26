import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  metadataBase: new URL('https://ramondaza.bo'),
  title: {
    template: "%s | Ramón Daza - Alcalde Cochabamba 2026",
    default: "Ramón Daza | Alcalde Cochabamba 2026 - Clima Perfecto",
  },
  description: "Sitio oficial de Ramón Daza, candidato a la Alcaldía de Cochabamba. Descubre la propuesta 'Clima Perfecto': un plan de desarrollo urbano sostenible, productivo y humano para el 2026.",
  keywords: ["Ramón Daza", "Alcalde Cochabamba", "Elecciones 2026", "Clima Perfecto", "Propuesta Política", "Cochabamba"],
  authors: [{ name: "Ramón Daza 2026" }],
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: "https://ramondaza.bo", // Placeholder URL
    title: "Ramón Daza | Alcalde Cochabamba 2026",
    description: "Únete a la fuerza que transformará Cochabamba. Orden, producción y bienestar.",
    siteName: "Ramón Daza Alcalde",
    images: [{
      url: "/images/ramon-daza-og.png", // Ensure we have a general OG image or reuse hero
      width: 1200,
      height: 630,
      alt: "Ramón Daza - Candidato Alcalde 2026",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramón Daza | Alcalde Cochabamba 2026",
    description: "Orden y Confianza para Cochabamba. Conoce nuestra propuesta.",
    images: ["/images/ramon-daza-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="adsense-init"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2637677821085391"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
