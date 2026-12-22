import { useEffect, useState } from 'react'
import { assetUrl } from '../assetUrl.js'
import { useLanguage } from '../i18n.jsx'

const INTERVAL_MS = 6000

export default function Slideshow({ slides }) {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  // Visitors who ask their device for less motion start with autoplay off.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const advancing = playing && !hovered && !focused

  // Depending on `current` restarts the timer after a manual slide change.
  useEffect(() => {
    if (!advancing) return
    const timer = setTimeout(
      () => setCurrent((current + 1) % slides.length),
      INTERVAL_MS,
    )
    return () => clearTimeout(timer)
  }, [advancing, current, slides.length])

  const move = (step) =>
    setCurrent((index) => (index + step + slides.length) % slides.length)

  return (
    <section
      className="slideshow"
      aria-roledescription={t({ en: 'carousel', zh: '轮播图' })}
      aria-label={t({ en: 'Highlights', zh: '精选内容' })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <div
        className="slideshow-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
        aria-live={advancing ? 'off' : 'polite'}
      >
        {slides.map(({ id, title, subtitle, image, alt }, index) => (
          <div
            key={id}
            className="slide"
            role="group"
            aria-roledescription={t({ en: 'slide', zh: '幻灯片' })}
            aria-label={t({
              en: `${index + 1} of ${slides.length}`,
              zh: `第 ${index + 1} 张，共 ${slides.length} 张`,
            })}
            inert={index !== current}
          >
            <img src={assetUrl(image)} alt={t(alt)} />
            <div className="slide-text">
              <div className="container">
                <h2>{t(title)}</h2>
                <p>{t(subtitle)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="slideshow-arrow previous"
        aria-label={t({ en: 'Previous slide', zh: '上一张' })}
        onClick={() => move(-1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="slideshow-arrow next"
        aria-label={t({ en: 'Next slide', zh: '下一张' })}
        onClick={() => move(1)}
      >
        ›
      </button>

      <div className="slideshow-controls">
        {slides.map(({ id }, index) => (
          <button
            key={id}
            type="button"
            className="slideshow-dot"
            aria-label={t({
              en: `Show slide ${index + 1}`,
              zh: `显示第 ${index + 1} 张`,
            })}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => setCurrent(index)}
          />
        ))}
        <button
          type="button"
          className="slideshow-toggle"
          onClick={() => setPlaying(!playing)}
        >
          {playing
            ? t({ en: 'Pause', zh: '暂停' })
            : t({ en: 'Play', zh: '播放' })}
        </button>
      </div>
    </section>
  )
}
