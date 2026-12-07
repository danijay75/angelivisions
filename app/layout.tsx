import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Poppins } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
})


const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://angelivisions.com"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Angeli Visions — Organisateur d'événements",
    template: "%s | Angeli Visions",
  },
  description:
    "Angeli Visions est un organisateur d'événements spécialisé dans la production musicale, l'organisation événementielle et les expériences immersives.",
  keywords: [
    "organisateur événements",

    "production musicale",
    "DJ",
    "événementiel",
    "festival",
    "LED walls",
    "mapping vidéo",
    "Angeli Visions",
  ],
  authors: [{ name: "Angeli Visions" }],
  creator: "Angeli Visions",
  openGraph: {
    type: "website",
    siteName: "Angeli Visions",
    title: "Angeli Visions — Organisateur d'événements",
    description:
      "Production musicale, organisation événementielle et expériences immersives.",
    url: BASE_URL,
    locale: "fr_FR",
    alternateLocale: ["en_US", "es_ES"],
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Angeli Visions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Angeli Visions — Organisateur d'événements",
    description:
      "Production musicale, organisation événementielle et expériences immersives.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Pas de canonical global : chaque page déclare le sien.
  // Un canonical d'accueil hérité faisait pointer les pages artistes et
  // les pages utilitaires vers la page d'accueil.
}

import { Toaster } from "sonner"
import { gtmId } from "@/lib/public-config"
import { buildGtmInitScript, isValidGtmId } from "@/lib/google-consent"
import { GoogleTagManagerNoScript } from "@/components/google-tag-manager-noscript"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const activeGtmId = isValidGtmId(gtmId) ? gtmId : ""

  return (
    <html suppressHydrationWarning lang="fr">
      <head>
        {activeGtmId ? (
          <script
            id="gtm-consent-init"
            dangerouslySetInnerHTML={{ __html: buildGtmInitScript(activeGtmId) }}
          />
        ) : null}
      </head>
      <body className={`${spaceGrotesk.variable} ${poppins.variable} font-sans min-h-screen antialiased`}>
        {activeGtmId ? <GoogleTagManagerNoScript gtmId={activeGtmId} /> : null}
        <Toaster position="top-center" richColors />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${BASE_URL}/#organization`,
                  name: "Angeli Visions",
                  url: BASE_URL,
                  logo: {
                    "@type": "ImageObject",
                    url: `${BASE_URL}/apple-icon.png`,
                    width: 180,
                    height: 180,
                  },
                  description:
                    "Angeli Visions est un organisateur d'événements spécialisé dans la production musicale, l'organisation événementielle et les expériences immersives.",
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "FR",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+33-6-63-79-67-42",
                    contactType: "customer service",
                    email: "contact@angelivisions.com",
                  },
                  sameAs: [
                    "https://facebook.com/angelivisions",
                    "https://instagram.com/angelivisions",
                    "https://tiktok.com/@angelivisions",
                    "https://x.com/angelivisions",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  url: BASE_URL,
                  name: "Angeli Visions",
                  publisher: {
                    "@id": `${BASE_URL}/#organization`,
                  },
                },
              ],
            }),
          }}
        />
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="bg-orb orb-orange animate-orb w-[600px] h-[600px] -top-20 -right-20 opacity-40" />
          <div className="bg-orb orb-blue animate-orb w-[800px] h-[800px] top-1/4 -left-40 delay-700 opacity-20" />
          <div className="bg-orb orb-white animate-orb w-[500px] h-[500px] bottom-0 right-1/4 delay-1000 opacity-10" />
        </div>
        {children}
      </body>
    </html>
  )
}
