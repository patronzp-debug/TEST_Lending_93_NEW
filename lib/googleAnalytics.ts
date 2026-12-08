const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export function setAnalyticsAllowed(allowed: boolean) {
  if (!GA_MEASUREMENT_ID) return

  Object.assign(window, { [`ga-disable-${GA_MEASUREMENT_ID}`]: !allowed })
  if (allowed) {
    loadAnalytics(GA_MEASUREMENT_ID)
    return
  }

  try {
    const savedCookies = document.cookie.split('; ').map((cookie) => cookie.split('=', 1)[0])
    // Google can store its cookies on the current host or a parent domain.
    const hostParts = window.location.hostname.split('.')
    for (const name of ['_ga', `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, '')}`]) {
      if (!savedCookies.includes(name)) continue

      const expiredCookie = `${name}=; Max-Age=0; Path=/`
      document.cookie = expiredCookie
      for (let offset = 0; offset < hostParts.length - 1; offset++) {
        document.cookie = `${expiredCookie}; Domain=${hostParts.slice(offset).join('.')}`
      }
    }
  } catch {
    // The analytics flag still applies when the browser blocks cookie access.
  }
}

function loadAnalytics(measurementId: string) {
  if (document.getElementById('google-analytics')) return

  const analyticsWindow = window as AnalyticsWindow
  const dataLayer = analyticsWindow.dataLayer ??= []
  analyticsWindow.gtag ??= function () {
    // eslint-disable-next-line prefer-rest-params -- The Google tag expects an Arguments object.
    dataLayer.push(arguments)
  }
  analyticsWindow.gtag('js', new Date())
  analyticsWindow.gtag('config', measurementId)

  const script = document.createElement('script')
  script.id = 'google-analytics'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}
