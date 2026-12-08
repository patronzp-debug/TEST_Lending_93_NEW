export const COOKIE_CONSENT_KEY = 'cookieConsent'
export const OPEN_COOKIE_SETTINGS = 'open-cookie-settings'

export type CookieConsent = 'all' | 'necessary'

export function readCookieConsent(): CookieConsent | null {
  try {
    const saved = localStorage.getItem(COOKIE_CONSENT_KEY)
    // The former “Зрозуміло” acknowledgement did not distinguish consent choices.
    return saved === 'all' || saved === 'necessary' ? saved : null
  } catch {
    return null
  }
}

export function saveCookieConsent(consent: CookieConsent) {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, consent)
  } catch {
    // The current tab can still honour the choice when storage is unavailable.
  }
}
