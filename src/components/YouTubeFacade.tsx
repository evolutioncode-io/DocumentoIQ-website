import { useState } from 'react'

type YouTubeFacadeProps = {
  /** Embed URL, e.g. https://www.youtube.com/embed/<id> */
  embedUrl: string
  title: string
}

/**
 * Shows the video thumbnail and loads the YouTube player only on click.
 * The player iframe costs ~1 MB of third-party JS; deferring it keeps the
 * page fast (Lighthouse "third-party facades").
 */
function YouTubeFacade({ embedUrl, title }: YouTubeFacadeProps) {
  const [active, setActive] = useState(false)
  const videoId = embedUrl.split('/embed/')[1]?.split(/[?&]/)[0] ?? ''

  if (active || !videoId) {
    return (
      <iframe
        className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className="group absolute inset-0 w-full h-full rounded-2xl shadow-2xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--color-accent-700)]"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi_webp/${videoId}/hqdefault.webp`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
        <svg className="w-20 h-14" viewBox="0 0 68 48" aria-hidden="true">
          <path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3S12.8.3 7.5 1.7a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FF0000" />
          <path d="M45 24 27 14v20z" fill="#fff" />
        </svg>
      </span>
    </button>
  )
}

export default YouTubeFacade
