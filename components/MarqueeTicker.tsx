interface MarqueeTickerProps {
  text: string
  variant?: 'solid' | 'glow'
}

export default function MarqueeTicker({ text, variant = 'solid' }: MarqueeTickerProps) {
  const label = text.trim().replace(/\s*✦$/, '')
  const phrases = label.split(/\s*✦\s*/)

  return (
    <div className={`marquee-ticker marquee-ticker--${variant}`}>
      <p className="sr-only">{label}</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee-item" key={copy}>
            {phrases.map((phrase, index) => (
              <span className="marquee-phrase" key={index}>
                {phrase}
                <span className="marquee-separator">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
