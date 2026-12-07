export const COOKIE_CONSENT_STORAGE_KEY = "cookieConsent"

export interface CookieConsentPreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  functional: boolean
}

export type ConsentStatus = "granted" | "denied"

export interface GoogleConsentState {
  ad_storage: ConsentStatus
  ad_user_data: ConsentStatus
  ad_personalization: ConsentStatus
  analytics_storage: ConsentStatus
  functionality_storage: ConsentStatus
  personalization_storage: ConsentStatus
  security_storage: ConsentStatus
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __avGtmInitialized?: boolean
  }
}

export function isValidGtmId(id: string): boolean {
  return /^GTM-[A-Z0-9]+$/i.test(id)
}

export function toGoogleConsentState(preferences: CookieConsentPreferences): GoogleConsentState {
  const analytics: ConsentStatus = preferences.analytics ? "granted" : "denied"
  const marketing: ConsentStatus = preferences.marketing ? "granted" : "denied"
  const functional: ConsentStatus = preferences.functional ? "granted" : "denied"

  return {
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    analytics_storage: analytics,
    functionality_storage: functional,
    personalization_storage: functional,
    security_storage: "granted",
  }
}

export function updateGoogleConsent(preferences: CookieConsentPreferences): void {
  if (typeof window === "undefined") {
    return
  }

  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // IMPORTANT : gtag/Consent Mode exige impérativement l'objet `arguments`, jamais un Array `[...args]`
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }

  window.gtag("consent", "update", toGoogleConsentState(preferences))
  window.dataLayer.push({
    event: "cookie_consent_update",
    cookie_consent: {
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      functional: Boolean(preferences.functional),
    },
  })
}

export function buildGtmInitScript(id: string): string {
  const serializedId = JSON.stringify(id)
  const serializedStorageKey = JSON.stringify(COOKIE_CONSENT_STORAGE_KEY)

  return `(function(w,d,s,l,i){var p=w.location.pathname;if(p==='/admin'||p.indexOf('/admin/')===0)return;if(w.__avGtmInitialized)return;w.__avGtmInitialized=true;w[l]=w[l]||[];function gtag(){w[l].push(arguments);}w.gtag=w.gtag||gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});try{var raw=w.localStorage.getItem(${serializedStorageKey});if(raw){var c=JSON.parse(raw);if(c&&typeof c==='object'){var m=c.marketing?'granted':'denied';var a=c.analytics?'granted':'denied';var fn=c.functional?'granted':'denied';gtag('consent','update',{ad_storage:m,ad_user_data:m,ad_personalization:m,analytics_storage:a,functionality_storage:fn,personalization_storage:fn,security_storage:'granted'});}}}catch(e){}w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${serializedId});`
}
