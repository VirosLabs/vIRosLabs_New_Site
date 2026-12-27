import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  SITE_DESCRIPTION,
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "./site-config";
import MotionProvider from "./components/MotionProvider";
import CookieConsent from "./components/CookieConsent";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: `${SITE_NAME} (Viros Labs) | Websites, Apps e Sistemas em Angola`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "desenvolvimento de software Angola",
    "empresa de tecnologia Angola",
    "criação de websites Angola",
    "desenvolvimento de aplicações móveis Angola",
    "sistemas personalizados Angola",
    "desenvolvimento web Luanda",
    "apps Android iOS Angola",
    "programação Luanda",
    SITE_NAME,
    ...SITE_ALTERNATE_NAMES,
  ],
  category: "technology",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Websites, Apps e Sistemas em Angola`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/programacao.jpg",
        alt: "Desenvolvimento de software na vIRos Lab's",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Websites, Apps e Sistemas em Angola`,
    description: SITE_DESCRIPTION,
    images: ["/programacao.jpg"],
  },
  icons: {
    icon: "/viros.jpg",
    shortcut: "/viros.jpg",
    apple: "/viros.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}#organization`,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAMES,
        url: SITE_URL.toString(),
        image: `${SITE_URL}programacao.jpg`,
        description: SITE_DESCRIPTION,
        slogan: "Ideias que viram software",
        knowsAbout: [
          "Desenvolvimento de websites",
          "Aplicações móveis",
          "Aplicações Android",
          "Aplicações iOS",
          "Sistemas personalizados",
          "E-commerce",
          "Jogos",
          "Plataformas web",
          "Cloud",
          "DevOps",
          "Consultoria tecnológica",
        ],
        telephone: "+244 929 277 043",
        email: "geral@viroslabs.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Luanda",
          addressCountry: "AO",
        },
        areaServed: [
          { "@type": "Country", name: "Angola" },
          { "@type": "Place", name: "Atendimento remoto global" },
        ],
        sameAs: SOCIAL_PROFILES,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de desenvolvimento de software",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Criação de websites e landing pages" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desenvolvimento de aplicações móveis Android e iOS" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desenvolvimento de sistemas e plataformas sob medida" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Criação de lojas e-commerce" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desenvolvimento de jogos" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cloud, DevOps e consultoria tecnológica" } },
          ],
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "07:30",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "07:30",
            closes: "13:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+244 929 277 043",
            email: "contacto@viroslabs.com",
            contactType: "sales",
            availableLanguage: "Portuguese",
          },
          {
            "@type": "ContactPoint",
            email: "suporte@viroslabs.com",
            contactType: "technical support",
            availableLanguage: "Portuguese",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL.toString(),
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAMES,
        inLanguage: "pt-AO",
        publisher: { "@id": `${SITE_URL}#organization` },
      },
    ],
  };

  return (
    <html lang="pt-AO">
      <body className={`${inter.variable} font-sans antialiased bg-white text-brand-dark`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
        <CookieConsent />
      </body>
    </html>
  );
}