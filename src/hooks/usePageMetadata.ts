import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { absoluteUrl, findRouteKey, languageFromPath, routeMappings, SITE_URL } from '../routes'
import { supportedLanguages, type SupportedLanguage } from '../utils/i18n'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

type JsonLd = Record<string, unknown>

type PageMetadataOptions = {
  title?: string
  description?: string
  titleKey?: string
  descriptionKey?: string
  namespace?: string
  /** Absolute or root-relative URL of the share image (1200x630). */
  image?: string
  type?: 'website' | 'article'
  ogTitle?: string
  ogDescription?: string
  twitterCard?: string
  /** Extra JSON-LD blocks for this page (SoftwareApplication, BlogPosting, FAQPage...). */
  structuredData?: JsonLd[]
  /** Pages that must not be indexed (e.g. 404). */
  noindex?: boolean
}

export type HeadData = {
  lang: SupportedLanguage
  title: string
  description: string
  canonical: string
  robots: string
  alternates: Array<{ hreflang: string; href: string }>
  meta: Array<{ key: 'name' | 'property'; name: string; content: string }>
  jsonLd: JsonLd[]
}

const ogLocales: Record<SupportedLanguage, string> = {
  en: 'en_US',
  'en-GB': 'en_GB',
  es: 'es_ES',
  'pt-BR': 'pt_BR',
}

const hreflangs: Record<SupportedLanguage, string> = {
  en: 'en-US',
  'en-GB': 'en-GB',
  es: 'es',
  'pt-BR': 'pt-BR',
}

export const organizationJsonLd: JsonLd = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'DocumentoIQ',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  sameAs: ['https://www.linkedin.com/company/documentoiq/', 'https://www.youtube.com/@DocumentoIQ_Official'],
}

/** Builds a FAQPage block from question/answer pairs. */
export function faqJsonLd(items: Array<{ question: string; answer: string }> | undefined): JsonLd[] {
  if (!Array.isArray(items) || items.length === 0) return []
  return [
    {
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]
}

function toAbsolute(url: string): string {
  return url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

function buildHead(pathname: string, opts: Required<Pick<PageMetadataOptions, 'image' | 'type'>> & PageMetadataOptions & { title: string; description: string }): HeadData {
  const lang = languageFromPath(pathname)
  const routeKey = findRouteKey(pathname)
  // Canonical: the route's own clean URL; unknown paths keep their pathname.
  const canonical = absoluteUrl(routeKey ? routeMappings[lang][routeKey] : pathname)
  const alternates = routeKey
    ? [
        ...supportedLanguages.map((lng) => ({ hreflang: hreflangs[lng], href: absoluteUrl(routeMappings[lng][routeKey]) })),
        { hreflang: 'x-default', href: absoluteUrl(routeMappings.en[routeKey]) },
      ]
    : []
  const image = toAbsolute(opts.image)
  const ogTitle = opts.ogTitle || opts.title
  const ogDescription = opts.ogDescription || opts.description

  const meta: HeadData['meta'] = [
    { key: 'property', name: 'og:type', content: opts.type },
    { key: 'property', name: 'og:url', content: canonical },
    { key: 'property', name: 'og:title', content: ogTitle },
    { key: 'property', name: 'og:description', content: ogDescription },
    { key: 'property', name: 'og:image', content: image },
    { key: 'property', name: 'og:site_name', content: 'DocumentoIQ' },
    { key: 'property', name: 'og:locale', content: ogLocales[lang] },
    { key: 'name', name: 'twitter:card', content: opts.twitterCard || 'summary_large_image' },
    { key: 'name', name: 'twitter:title', content: ogTitle },
    { key: 'name', name: 'twitter:description', content: ogDescription },
    { key: 'name', name: 'twitter:image', content: image },
  ]

  const jsonLd: JsonLd[] = [
    organizationJsonLd,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'DocumentoIQ',
      url: `${SITE_URL}/`,
      inLanguage: hreflangs[lang],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ]
  if (routeKey && routeKey !== 'home') {
    jsonLd.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'DocumentoIQ', item: absoluteUrl(routeMappings[lang].home) },
        { '@type': 'ListItem', position: 2, name: opts.title.split(' | ')[0], item: canonical },
      ],
    })
  }
  jsonLd.push(...(opts.structuredData ?? []))

  return {
    lang,
    title: opts.title,
    description: opts.description,
    canonical,
    robots: opts.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    alternates,
    meta,
    jsonLd: jsonLd.map((block) => ({ '@context': 'https://schema.org', ...block })),
  }
}

// ---- SSR collection ------------------------------------------------------

let ssrHead: { current: HeadData | null } | null = null

/** Called by entry-server before each render; usePageMetadata fills it. */
export function collectHead() {
  ssrHead = { current: null }
  return ssrHead
}

function reportSsrHead(head: HeadData) {
  if (typeof window === 'undefined' && ssrHead) ssrHead.current = head
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Serialises the head for the prerendered HTML (same tags the hook manages). */
export function renderHeadTags(head: HeadData): string {
  const tags = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
    `<meta name="robots" content="${head.robots}" />`,
    `<link rel="canonical" href="${head.canonical}" />`,
    ...head.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...head.meta.map((m) => `<meta ${m.key}="${m.name}" content="${escapeHtml(m.content)}" />`),
    ...head.jsonLd.map(
      (block) => `<script type="application/ld+json" data-page-jsonld>${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  return tags.join('\n    ')
}

// ---- Client DOM updates --------------------------------------------------

function upsertMeta(key: 'name' | 'property', name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function applyHead(head: HeadData) {
  document.documentElement.lang = head.lang
  document.title = head.title
  upsertMeta('name', 'description', head.description)
  upsertMeta('name', 'robots', head.robots)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = head.canonical

  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  for (const alt of head.alternates) {
    const link = document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = alt.hreflang
    link.href = alt.href
    document.head.appendChild(link)
  }

  for (const m of head.meta) upsertMeta(m.key, m.name, m.content)

  document.head.querySelectorAll('script[data-page-jsonld]').forEach((el) => el.remove())
  for (const block of head.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-page-jsonld', '')
    script.textContent = JSON.stringify(block)
    document.head.appendChild(script)
  }
}

export function usePageMetadata({
  title,
  description,
  titleKey,
  descriptionKey,
  namespace = 'meta',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  ...rest
}: PageMetadataOptions) {
  const { t } = useTranslation(namespace)
  const { pathname } = useLocation()

  const finalTitle = titleKey ? t(titleKey) : title || 'DocumentoIQ'
  const finalDescription = descriptionKey ? t(descriptionKey) : description || ''

  const head = buildHead(pathname, { ...rest, title: finalTitle, description: finalDescription, image, type })

  reportSsrHead(head)

  const serialized = JSON.stringify(head)
  useEffect(() => {
    applyHead(JSON.parse(serialized) as HeadData)
  }, [serialized])
}
