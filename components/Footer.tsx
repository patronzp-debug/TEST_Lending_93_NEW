'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { OPEN_COOKIE_SETTINGS } from '@/lib/cookieConsent'

/* ============================================================
   FOOTER — мінімалістичний, кінематографічний
   ============================================================ */

const SOCIALS = [
  { name: 'Telegram', icon: '/icons/footer_svg/telegram.svg', href: 'https://t.me/rekruting_93optb' },
  { name: 'Instagram', icon: '/icons/footer_svg/instagram.svg', href: 'https://www.instagram.com/p/DaVBrqMiAXA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { name: 'Facebook', icon: '/icons/footer_svg/facebook.svg', href: 'https://www.facebook.com/profile.php?id=61591548422987' },
  { name: 'TikTok', icon: '/icons/footer_svg/tiktok.svg', href: '#' },
  { name: 'YouTube', icon: '/icons/footer_svg/youtube.svg', href: '#' },
]

const CONTACTS = [
  {
    label: 'ПИШІТЬ',
    href: 'mailto:army93optb@gmail.com',
    value: 'army93optb@gmail.com',
  },
  {
    label: 'РЕКРУТИНГ',
    href: 'tel:+380669754453',
    value: '+38(066)-975-44-53',
  },
  {
    label: 'ГАРЯЧА ЛІНІЯ',
    href: 'tel:+380633939824',
    value: '+38 (063) 393 98 24',
  },
]

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer
      style={{
        background: '#050505',
        borderTop: '1px solid #111',
        padding: 'clamp(48px, 6vw, 72px) clamp(20px, 5vw, 80px) clamp(28px, 4vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Very faint horizontal gradient line at top */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: 0, left: '5%', right: '5%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,90,0,0.2), transparent)',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Top row: logo + contacts */}
        <div className="footer-top-row">
          {/* Logo / identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Image
              src="/logos/93_optb/Logo_section_hero.webp"
              alt="93 ОБРЕБ Логотип"
              width={48}
              height={48}
              className="object-contain"
              style={{ filter: 'drop-shadow(0 0 12px rgba(255,90,0,0.5))' }}
            />
            <div>
              <span style={{
                fontFamily: 'var(--font-oswald)',
                fontSize: 'clamp(1.15rem, 1.8vw, 1.4rem)',
                fontWeight: 700,
                color: '#ececec',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>
                93 ОБРЕБ
              </span>
              <span style={{
                display: 'block',
                fontFamily: 'var(--font-roboto-mono)',
                fontSize: '0.65rem',
                color: '#888',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginTop: '3px',
              }}>
                Окремий Батальйон Радіоелектронної Боротьби
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 md:gap-12">
            {CONTACTS.map(contact => (
              <div key={contact.href} className="flex flex-col gap-1">
                <span style={{
                  fontFamily: 'var(--font-roboto-mono)',
                  fontSize: '0.78rem',
                  color: '#888',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}>
                  {contact.label}
                </span>
                <motion.a
                  href={contact.href}
                  style={{
                    fontFamily: 'var(--font-roboto-mono)',
                    fontSize: '1.05rem',
                    color: '#ececec',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  whileHover={{ color: '#ff5a00' }}
                >
                  {contact.value}
                </motion.a>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: '#111',
          margin: 'clamp(28px, 3vw, 40px) 0',
        }} />

        {/* Socials Block */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '24px',
          marginBottom: 'clamp(28px, 3vw, 40px)',
        }}>
          {SOCIALS.map(social => (
            <motion.a
              key={social.name}
              href={social.href}
              target={social.href === '#' ? undefined : '_blank'}
              rel={social.href === '#' ? undefined : 'noopener noreferrer'}
              onClick={social.href === '#'
                ? (e) => { e.preventDefault(); alert('Сервіс в розробці') }
                : undefined}
              aria-label={social.name}
              style={{
                display: 'inline-flex',
                opacity: 0.6,
                cursor: 'pointer',
              }}
              whileHover={{
                opacity: 1,
                y: -2,
                filter: 'drop-shadow(0 0 8px rgba(255,90,0,0.5))',
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Image
                src={social.icon}
                alt={social.name}
                width={32}
                height={32}
                className="object-contain"
              />
            </motion.a>
          ))}
        </div>

        {/* Bottom row: copyright + disclaimer */}
        <div className="footer-bottom-row">
          <p style={{
            fontFamily: 'var(--font-roboto-mono)',
            fontSize: '0.68rem',
            color: '#888',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}>
            © {YEAR} · 93 ОБРЕБ · Всі права захищені
          </p>
          <button
            type="button"
            className="cursor-pointer text-[0.68rem] text-[#b3b3b3] underline underline-offset-4 hover:text-white focus-visible:text-white"
            aria-haspopup="dialog"
            onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
          >
            Налаштування cookie
          </button>
          <p style={{
            fontFamily: 'var(--font-roboto-mono)',
            fontSize: '0.68rem',
            color: '#888',
            letterSpacing: '0.08em',
            textAlign: 'right' as const,
          }}>
            Слава Україні · Героям слава
          </p>
        </div>
      </div>
    </footer>
  )
}
