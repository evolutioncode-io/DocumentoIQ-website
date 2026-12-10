import i18n, { type BackendModule, type ResourceKey } from 'i18next'
import { initReactI18next } from 'react-i18next'

export const supportedLanguages = ['en', 'en-GB', 'es', 'pt-BR'] as const
export type SupportedLanguage = (typeof supportedLanguages)[number]

/**
 * Namespace -> JSON file (relative to src/locales/<lang>/).
 * Each namespace is its own chunk, so a page only downloads the
 * translations of its own language and its own namespaces.
 */
const namespaceFiles: Record<string, string> = {
  common: 'common', nav: 'nav', meta: 'meta',
  home: 'pages/home', product: 'pages/product', useCases: 'pages/useCases',
  notaries: 'pages/notaries', banking: 'pages/banking', legal: 'pages/legal', howWeWork: 'pages/howWeWork',
  about: 'pages/about', contact: 'pages/contact', blog: 'pages/blog',
  privacy: 'pages/privacy', terms: 'pages/terms', cookies: 'pages/cookies',
  security: 'pages/security', partners: 'pages/partners', plans: 'pages/plans',
  pricing: 'pages/pricing',
  blog_00_IDP: 'blogs/00-IDP', blog_01_invest: 'blogs/01-invest',
  blog_02_solutions: 'blogs/02_solutions', blog_03_future: 'blogs/03_future',
  blog_04_beyond: 'blogs/03_beyond', blog_05_procedure: 'blogs/05_procedure',
  blog_06_human: 'blogs/06_human', blog_07_custom: 'blogs/07_custom',
  blog_08_ai_action: 'blogs/08_ai_action', blog_09_resources: 'blogs/09_resources',
  meta_00_IDP: 'metadata/00-IDP', meta_01_invest: 'metadata/01-invest',
  meta_02_solutions: 'metadata/02_solutions', meta_03_future: 'metadata/03_future',
  meta_04_beyond: 'metadata/04_beyond', meta_05_procedure: 'metadata/05_procedure',
  meta_06_human: 'metadata/06_human', meta_07_custom: 'metadata/07_custom',
  meta_08_ai_action: 'metadata/08_ai_action', meta_09_resources: 'metadata/09_resources',
}

const localeLoaders = import.meta.glob<{ default: ResourceKey }>('../locales/**/*.json')

/** Loads one namespace of one language (resolves to an empty bundle if missing). */
export async function loadNamespace(lng: string, ns: string): Promise<ResourceKey> {
  const file = namespaceFiles[ns]
  const loader = file ? localeLoaders[`../locales/${lng}/${file}.json`] : undefined
  if (!loader) return {}
  const mod = await loader()
  return mod.default
}

const lazyBackend: BackendModule = {
  type: 'backend',
  init() {},
  read(lng, ns, callback) {
    loadNamespace(lng, ns)
      .then((data) => callback(null, data))
      .catch((error: unknown) => callback(error as Error, null))
  },
}

/** Language of the current URL, read before React renders to avoid flicker. */
function getLanguageFromPath(): SupportedLanguage {
  if (typeof window === 'undefined') return 'en'
  const firstSegment = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (firstSegment === 'es') return 'es'
  if (firstSegment === 'pt-br') return 'pt-BR'
  if (firstSegment === 'en-gb') return 'en-GB'
  return 'en'
}

type InlineResources = Record<string, Record<string, ResourceKey>>

declare global {
  interface Window {
    /** Translations used by the prerendered page, inlined by scripts/prerender.mjs. */
    __I18N__?: InlineResources
  }
}

const inlineResources = typeof window !== 'undefined' ? window.__I18N__ : undefined

export const i18nReady = i18n
  .use(lazyBackend)
  .use(initReactI18next)
  .init({
    lng: getLanguageFromPath(),
    fallbackLng: { 'en-GB': ['en'], default: ['en'] },
    defaultNS: 'common',
    ns: ['common'],
    supportedLngs: supportedLanguages,
    interpolation: { escapeValue: false },
    // Inlined bundles are used as-is; anything else is loaded on demand.
    resources: inlineResources,
    partialBundledLanguages: true,
    react: { useSuspense: true },
  })

export default i18n
