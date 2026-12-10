import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useLanguage } from '../hooks/useLanguage'
import type { SupportedLanguage } from '../utils/i18n'

type Short = {
  /** YouTube video id */
  id: string
  title: string
  duration: string
}

type Layout = 'desktop' | 'mobile'

const CHANNEL_URL = 'https://www.youtube.com/@DocumentoIQ_Official'

/** Tailwind `lg` breakpoint: below it the carousel is shown, above it the featured layout. */
const DESKTOP_QUERY = '(min-width: 1024px)'

/**
 * Shorts per language. A language without shorts does not render the section,
 * so the videos are never shown under a page written in another language.
 */
const shortsByLanguage: Partial<Record<SupportedLanguage, Short[]>> = {
  es: [
    { id: 'BFtnzuYpaEc', title: '¿Quiere triplicar ingresos sin aumentar su equipo?', duration: '0:31' },
    { id: 'bDbY8i7723Q', title: 'Resultados en minutos con DocumentoIQ', duration: '0:30' },
    { id: 'Q-Z4rDneq-4', title: '¿Firmaría un contrato solo porque la IA lo revisó?', duration: '0:34' },
    { id: 'sXCsB4B9foA', title: 'Con DocumentoIQ no tiene que perder horas procesando facturas', duration: '0:33' },
  ],
}

const focusRing =
  'focus:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--color-accent-700)]'

/** Vertical (9:16) thumbnail that YouTube generates for every short. */
function thumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi_webp/${id}/oar2.webp`
}

type ShortPlayerProps = {
  short: Short
  playing: boolean
  onPlay: () => void
  playLabel: string
  /** Shows the title over the thumbnail (used when no caption is rendered below). */
  showTitle?: boolean
}

/**
 * Thumbnail with a play button; the YouTube player is loaded only on click,
 * same reason as YouTubeFacade (the iframe costs ~1 MB of third-party JS).
 * The parent sets the width; the height follows the 9:16 ratio.
 */
function ShortPlayer({ short, playing, onPlay, playLabel, showTitle = false }: ShortPlayerProps) {
  return (
    <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border border-ui bg-[#EEF1F5]">
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&rel=0`}
          title={short.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={onPlay}
          aria-label={playLabel}
          className={`group absolute inset-0 w-full h-full cursor-pointer ${focusRing} focus-visible:ring-inset`}
        >
          <img
            src={thumbnailUrl(short.id)}
            alt=""
            width={1080}
            height={1920}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {showTitle && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-[#0D1C30]/0 to-[#0D1C30]/90"
            />
          )}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-white text-[#12263F] shadow-lg group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
          {showTitle && (
            <span className="absolute inset-x-4 bottom-4 text-left text-white font-semibold" aria-hidden="true">
              {short.title}
            </span>
          )}
        </button>
      )}
    </div>
  )
}

/**
 * Shorts block shown above the footer.
 * Desktop: one featured short plus the list of all of them.
 * Mobile: horizontal carousel, one tap to play.
 */
function ShortsSection() {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()

  const [selected, setSelected] = useState(0)
  // Both layouts are in the DOM (one hidden by CSS), so the player is tied to
  // the layout where it was started: otherwise the video would play twice.
  const [playing, setPlaying] = useState<{ id: string; layout: Layout } | null>(null)

  // Stop the video when the viewport crosses the breakpoint; the layout that
  // was playing becomes hidden and its sound would keep going.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    const stop = () => setPlaying(null)
    query.addEventListener('change', stop)
    return () => query.removeEventListener('change', stop)
  }, [])

  const shorts = shortsByLanguage[currentLanguage] ?? []
  if (shorts.length === 0) return null

  const featured = shorts[Math.min(selected, shorts.length - 1)]
  const isPlaying = (short: Short, layout: Layout) => playing?.id === short.id && playing.layout === layout

  const heading = (
    <div>
      <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--color-accent-700)] mb-2">
        {t('shorts.eyebrow')}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-heading">{t('shorts.title')}</h2>
    </div>
  )

  const channelLink = (
    <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="link font-semibold inline-block py-3">
      {t('shorts.viewAll')}
    </a>
  )

  return (
    <section className="bg-surface border-t border-ui py-16 lg:py-20">
      {/* Desktop: featured short + list */}
      <div className="hidden lg:flex max-w-5xl mx-auto px-6 items-center justify-center gap-14">
        <div className="w-[340px] shrink-0">
          <ShortPlayer
            key={featured.id}
            short={featured}
            playing={isPlaying(featured, 'desktop')}
            onPlay={() => setPlaying({ id: featured.id, layout: 'desktop' })}
            playLabel={t('shorts.play', { title: featured.title })}
            showTitle
          />
        </div>
        <div className="w-[420px] flex flex-col gap-5">
          {heading}
          <ul className="flex flex-col gap-2.5">
            {shorts.map((short, index) => {
              const isSelected = short.id === featured.id
              return (
                <li key={short.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(index)
                      setPlaying({ id: short.id, layout: 'desktop' })
                    }}
                    aria-current={isSelected ? 'true' : undefined}
                    aria-label={t('shorts.play', { title: short.title })}
                    className={`w-full flex items-center gap-3.5 p-2.5 rounded-xl border text-left cursor-pointer transition-colors ${focusRing} ${
                      isSelected
                        ? 'border-[color:var(--color-accent-700)] bg-surface-muted'
                        : 'border-ui hover:bg-surface-muted'
                    }`}
                  >
                    <img
                      src={thumbnailUrl(short.id)}
                      alt=""
                      width={40}
                      height={71}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-[71px] shrink-0 rounded-lg object-cover bg-[#EEF1F5]"
                    />
                    <span className="flex flex-col gap-1">
                      <span className="text-[15px] font-semibold text-[color:var(--color-neutral-900)]">
                        {short.title}
                      </span>
                      <span className="text-sm text-body">{short.duration}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div>{channelLink}</div>
        </div>
      </div>

      {/* Mobile: swipeable carousel, the next card peeks from the edge */}
      <div className="lg:hidden flex flex-col gap-5">
        <div className="px-6">{heading}</div>
        <ul className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-2">
          {shorts.map((short) => (
            <li key={short.id} className="w-60 shrink-0 snap-start flex flex-col gap-2.5">
              <ShortPlayer
                short={short}
                playing={isPlaying(short, 'mobile')}
                onPlay={() => setPlaying({ id: short.id, layout: 'mobile' })}
                playLabel={t('shorts.play', { title: short.title })}
              />
              <div className="flex flex-col gap-1">
                <p className="text-[15px] font-semibold text-[color:var(--color-neutral-900)]">{short.title}</p>
                <p className="text-sm text-body">{short.duration}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="px-6">{channelLink}</div>
      </div>
    </section>
  )
}

export default ShortsSection
