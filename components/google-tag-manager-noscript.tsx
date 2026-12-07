"use client"

import { usePathname } from "next/navigation"

export function GoogleTagManagerNoScript({ gtmId }: { gtmId: string }) {
  const pathname = usePathname()

  if (!gtmId || pathname === "/admin" || pathname?.startsWith("/admin/")) {
    return null
  }

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}
