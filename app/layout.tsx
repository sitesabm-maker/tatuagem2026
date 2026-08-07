import type { Metadata } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ADDRESS, LINKS, SITE } from "@/lib/constants";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const title = "Lan Tattoo | Black & Grey Realism em São Paulo";
const description =
  "Lan Tattoo — Allan Ferreira. Especialista em Black & Grey Realism, tatuagens realistas e projetos personalizados na Zona Leste de São Paulo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: `%s | ${SITE.name}`,
  },
  description,
  keywords: [
    "Lan Tattoo",
    "Allan Ferreira Tattoo",
    "Tatuador Black Grey São Paulo",
    "Tatuador Zona Leste São Paulo",
    "Black & Grey Realism São Paulo",
    "Studio de Tatuagem Zona Leste",
    "Tatuagem Realista São Paulo",
    "Tatuagem Penha São Paulo",
  ],
  openGraph: {
    title,
    description,
    siteName: SITE.name,
    url: SITE.url,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: SITE.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "TattooParlor"],
  name: SITE.name,
  image: `${SITE.url}/opengraph-image`,
  url: SITE.url,
  telephone: LINKS.phoneHref.replace("tel:", ""),
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${ADDRESS.line1}, ${ADDRESS.line2}`,
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: ADDRESS.zip,
    addressCountry: "BR",
  },
  areaServed: "São Paulo",
  sameAs: [LINKS.instagram],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "161",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoni.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void font-sans text-bone">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
