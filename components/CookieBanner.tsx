'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Cookie, X } from 'lucide-react'
import { useIntro } from '@/components/providers/IntroContext'
import { COOKIE_CONSENT_KEY, OPEN_COOKIE_SETTINGS, readCookieConsent, saveCookieConsent, type CookieConsent } from '@/lib/cookieConsent'
import { setAnalyticsAllowed } from '@/lib/googleAnalytics'
import styles from './CookieBanner.module.css'

export default function CookieBanner() {
  const { isIntro } = useIntro()
  const [consent, setConsent] = useState<CookieConsent | null>()
  const [allowAnalytics, setAllowAnalytics] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    function syncConsent() {
      const saved = readCookieConsent()
      setAnalyticsAllowed(saved === 'all')
      setConsent(saved)
    }

    function handleStorage(event: StorageEvent) {
      if (event.key === COOKIE_CONSENT_KEY || event.key === null) syncConsent()
    }

    const frame = window.requestAnimationFrame(syncConsent)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const openSettings = useCallback(() => {
    setAllowAnalytics(consent === 'all')
    dialog.current?.showModal()
  }, [consent])

  useEffect(() => {
    window.addEventListener(OPEN_COOKIE_SETTINGS, openSettings)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, openSettings)
  }, [openSettings])

  function choose(choice: CookieConsent) {
    setAnalyticsAllowed(choice === 'all')
    saveCookieConsent(choice)
    setConsent(choice)
    dialog.current?.close()
  }

  return (
    <>
      {!isIntro && consent === null && (
        <section id="cookie-banner" className={`${styles.panel} ${styles.banner}`} aria-labelledby="cookie-banner-title">
          <div className={styles.emblem}>
            <Cookie aria-hidden="true" strokeWidth={1.65} />
          </div>
          <h2 id="cookie-banner-title" className={styles.title}>Ми використовуємо cookie</h2>
          <p className={styles.description}>Для аналітики відвідувань і покращення роботи сайту.</p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={() => choose('all')}>
              Прийняти все
            </button>
            <button type="button" className={styles.secondary} aria-haspopup="dialog" onClick={openSettings}>
              Налаштувати
            </button>
            <button type="button" className={styles.essential} onClick={() => choose('necessary')}>
              Лише необхідні
            </button>
          </div>
        </section>
      )}

      <dialog ref={dialog} className={`${styles.panel} ${styles.settings}`} aria-labelledby="cookie-settings-title" data-lenis-prevent>
        <form onSubmit={(event) => {
          event.preventDefault()
          choose(allowAnalytics ? 'all' : 'necessary')
        }}>
          <div className={styles.settingsHeader}>
            <h2 id="cookie-settings-title" className={styles.title}>Налаштування cookie</h2>
            <button type="button" className={styles.close} aria-label="Закрити налаштування cookie" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.preference}>
            <div>
              <strong>Необхідні</strong>
              <p className={styles.description}>Зберігають ваш вибір і підтримують роботу сайту.</p>
            </div>
            <small>Завжди активні</small>
          </div>
          <label className={styles.preference}>
            <span>
              <strong>Аналітичні</strong>
              <small className={styles.description}>Дозволяють вимірювати відвідуваність за допомогою Google Analytics.</small>
            </span>
            <input type="checkbox" checked={allowAnalytics} onChange={(event) => setAllowAnalytics(event.target.checked)} />
          </label>

          <button type="submit" className={styles.primary}>Зберегти вибір</button>
        </form>
      </dialog>
    </>
  )
}
