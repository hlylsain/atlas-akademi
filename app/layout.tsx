import type { Metadata, Viewport } from "next";
import "@fontsource/schibsted-grotesk/400.css";
import "@fontsource/schibsted-grotesk/500.css";
import "@fontsource/schibsted-grotesk/700.css";
import "@fontsource/schibsted-grotesk/800.css";
import "./globals.css";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Atlas Akademi | Çankaya YKS Hazırlık, İngilizce ve Yurt Dışı Danışmanlık",
    template: "%s | Atlas Akademi",
  },
  description:
    "Çankaya, Ankara'da YKS hazırlık, Genel İngilizce, Almanca, IELTS ve TOEFL kursları ile yurt dışı eğitim danışmanlığı. En fazla 12 kişilik sınıflar, ücretsiz seviye tespiti.",
  keywords: [
    "Çankaya YKS hazırlık",
    "Ankara İngilizce kursu",
    "Kızılay dil kursu",
    "IELTS kursu Ankara",
    "yurt dışı eğitim danışmanlığı Ankara",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    title: "Atlas Akademi | Çankaya YKS Hazırlık ve Yabancı Dil",
    description: "Küçük sınıflar, haftalık deneme, veliye düzenli rapor. Ücretsiz seviye tespiti için başvurun.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#b0264f",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  telephone: site.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Çankaya",
    addressRegion: "Ankara",
    addressCountry: "TR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
