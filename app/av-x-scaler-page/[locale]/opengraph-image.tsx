import { ImageResponse } from "next/og"
import { landingContent } from "../content"
import { PAGE_LOCALES, localePath, type PageLocale } from "../locales"

export const runtime = "edge"
export const alt = "AV X-Scaler"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const pageLocale = (PAGE_LOCALES as readonly string[]).includes(locale)
    ? (locale as PageLocale)
    : "fr"
  const content = landingContent[pageLocale]

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #090b0f 0%, #11151d 55%, #17273c 100%)",
          fontFamily: "sans-serif",
          padding: "60px 70px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(79, 124, 172, 0.35)",
            filter: "blur(90px)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -100,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(79, 124, 172, 0.2)",
            filter: "blur(90px)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 16,
              background: "#111214",
              border: "2px solid #2C313A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
              <rect x="12" y="38" width="14" height="14" rx="3" fill="#4F7CAC" />
              <path
                d="M14 26H35A3 3 0 0 1 38 29V50"
                stroke="#ECEEF2"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 14H47A3 3 0 0 1 50 17V50"
                stroke="#ECEEF2"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#ECEEF2", display: "flex" }}>
              AV X-Scaler
            </div>
            <div
              style={{
                fontSize: 14,
                letterSpacing: 3,
                color: "#8BB3DE",
                marginTop: 4,
                display: "flex",
              }}
            >
              ANGELI VISIONS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div
            style={{
              fontSize: 50,
              fontWeight: 800,
              color: "#ECEEF2",
              lineHeight: 1.15,
              letterSpacing: -1.5,
              display: "flex",
            }}
          >
            {content.hero.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["Windows 10 / 11", "macOS Universal", "IA Locale · 4K / 8K"].map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: "1px solid rgba(236,238,242,0.18)",
                  color: "rgba(236, 238, 242, 0.88)",
                  fontSize: 18,
                  display: "flex",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#8BB3DE",
              display: "flex",
            }}
          >
            angelivisions.com{localePath(pageLocale)}
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
