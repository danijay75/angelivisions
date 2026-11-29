import type { Metadata } from "next"
import { landingContent } from "./content"
import release from "./release.json"
import { OG_LOCALES, PAGE_LOCALES, localePath, type PageLocale } from "./locales"

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://angelivisions.com"
export const APP_VERSION = release.windowsVersion
export const MAC_APP_VERSION = release.macVersion

function absolutePath(locale: PageLocale): string {
  return `${BASE_URL}${localePath(locale)}`
}

const languageAlternates: Record<string, string> = Object.fromEntries(
  PAGE_LOCALES.map((locale) => [locale, absolutePath(locale)]),
)

languageAlternates["x-default"] = absolutePath("fr")

function toAbsoluteUrl(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `${BASE_URL}${url}`
}

const downloadUrls = [
  toAbsoluteUrl(release.windowsInstallerUrl),
  toAbsoluteUrl(release.windowsPortableUrl),
  toAbsoluteUrl(release.macUniversalUrl),
]

export function buildMetadata(locale: PageLocale): Metadata {
  const content = landingContent[locale]
  const url = absolutePath(locale)
  const ogImageUrl = `${url}/opengraph-image`

  return {
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    alternates: {
      canonical: url,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      siteName: "Angeli Visions",
      title: content.meta.title,
      description: content.meta.description,
      url,
      locale: OG_LOCALES[locale],
      alternateLocale: PAGE_LOCALES.filter((item) => item !== locale).map(
        (item) => OG_LOCALES[item],
      ),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: content.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

export function buildJsonLd(locale: PageLocale) {
  const content = landingContent[locale]
  const url = absolutePath(locale)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "AV X-Scaler",
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video upscaling & transcoding",
        operatingSystem: "Windows 10, Windows 11, macOS 12+",
        softwareVersion: APP_VERSION,
        description: content.meta.description,
        inLanguage: content.lang,
        url,
        downloadUrl: downloadUrls,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        publisher: {
          "@type": "Organization",
          name: "Angeli Visions",
          url: BASE_URL,
        },
        featureList: content.features.items.map((item) => item.title),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: content.lang,
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Angeli Visions",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "AV X-Scaler",
            item: url,
          },
        ],
      },
    ],
  }
}
