import type { SupportedLanguage } from './utils/i18n'

/** Canonical public origin of the marketing site. */
export const SITE_URL = 'https://www.documentoiq.com'

/** URL prefix of each language (English US has none). */
export const languagePrefixes: Record<SupportedLanguage, string> = {
  en: '',
  'en-GB': '/en-gb',
  es: '/es',
  'pt-BR': '/pt-br',
}

// Route mappings for SEO-friendly URLs
export const routeMappings = {
  en: {
    home: '/',
    product: '/product',
    legalHelpAiNotaries: '/documentoiq-notaries',
    legalHelpAiBanking: '/documentoiq-banking',
    legalHelpAiLegal: '/documentoiq-legal',
    howWeWork: '/how-we-work',
    useCases: '/use-cases',
    about: '/about',
    contact: '/contact',
    blog: '/blog',
    privacy: '/privacy',
    terms: '/terms',
    cookies: '/cookies',
    security: '/security',
    partners: '/partners',
    plans: '/plans',
    blog00Idp: '/blog/what-is-intelligent-document-processing-idp',
    blog01Invest: '/blog/is-investing-in-custom-ai-worth-it',
    blog02Solutions: '/blog/custom-ai-solutions-how-to-power-up-your-business',
    blog03Future: '/blog/the-future-of-legal-work-how-ai-is-transforming-document-management',
    blog04Beyond: '/blog/beyond-the-ai-model-war-why-application-led-ai-wins-in-2026',
    blog05Procedure: '/blog/how-documentoiq-is-transforming-legal-document-processing',
    blog06Human: '/blog/why-ai-needs-human-logic-to-be-truly-useful',
    blog07Custom: '/blog/tailored-ai-for-legal-document-processing',
    blog08AiAction: '/blog/ai-in-action-what-separates-implementation-from-pilot',
    blog09Resources: '/blog/advanced-ocr-what-it-is-how-it-works',
  },
  es: {
    home: '/es/',
    product: '/es/producto',
    legalHelpAiNotaries: '/es/documentoiq-notarias',
    legalHelpAiBanking: '/es/documentoiq-banca',
    legalHelpAiLegal: '/es/documentoiq-legal',
    howWeWork: '/es/how-we-work',
    useCases: '/es/casos-de-uso',
    about: '/es/nosotros',
    contact: '/es/contacto',
    blog: '/es/blog',
    privacy: '/es/privacidad',
    terms: '/es/terminos',
    cookies: '/es/cookies',
    security: '/es/seguridad',
    partners: '/es/partners',
    plans: '/es/planes',
    blog00Idp: '/es/blog/que-es-procesamiento-inteligente-documentos-idp',
    blog01Invest: '/es/blog/vale-la-pena-invertir-en-ia-personalizada',
    blog02Solutions: '/es/blog/soluciones-de-ia-a-medida-como-potenciar-tu-empresa',
    blog03Future: '/es/blog/el-futuro-del-trabajo-legal-como-la-ia-esta-transformando-la-gestion-de-documentos',
    blog04Beyond: '/es/blog/mas-alla-de-la-guerra-de-modelos-de-ia-por-que-la-ia-liderada-por-aplicaciones-gana-en-2026',
    blog05Procedure: '/es/blog/como-documentoiq-esta-transformando-el-procesamiento-de-documentos-legales',
    blog06Human: '/es/blog/por-que-la-ia-necesita-logica-humana-para-ser-realmente-util',
    blog07Custom: '/es/blog/ia-a-medida-para-el-procesamiento-de-documentos-legales',
    blog08AiAction: '/es/blog/ia-en-accion-que-separa-una-implementacion-exitosa-de-un-piloto',
    blog09Resources: '/es/blog/ocr-avanzado-que-es-como-funciona',
  },
  'pt-BR': {
    home: '/pt-br/',
    product: '/pt-br/produto',
    legalHelpAiNotaries: '/pt-br/documentoiq-notarios',
    legalHelpAiBanking: '/pt-br/documentoiq-bancario',
    legalHelpAiLegal: '/pt-br/documentoiq-juridico',
    howWeWork: '/pt-br/how-we-work',
    useCases: '/pt-br/casos-de-uso',
    about: '/pt-br/sobre',
    contact: '/pt-br/contato',
    blog: '/pt-br/blog',
    privacy: '/pt-br/privacidade',
    terms: '/pt-br/termos',
    cookies: '/pt-br/cookies',
    security: '/pt-br/seguranca',
    partners: '/pt-br/partners',
    plans: '/pt-br/planos',
    blog00Idp: '/pt-br/blog/o-que-e-processamento-inteligente-documentos-idp',
    blog01Invest: '/pt-br/blog/vale-a-pena-investir-em-ia-personalizada',
    blog02Solutions: '/pt-br/blog/solucoes-de-ia-sob-medida-como-potencializar-sua-empresa',
    blog03Future: '/pt-br/blog/o-futuro-do-trabalho-juridico-como-a-ia-esta-transformando-a-gestao-de-documentos',
    blog04Beyond: '/pt-br/blog/alem-da-guerra-de-modelos-de-ia-por-que-a-ia-liderada-por-aplicativos-vence-em-2026',
    blog05Procedure: '/pt-br/blog/como-o-documentoiq-esta-transformando-o-processamento-de-documentos-juridicos',
    blog06Human: '/pt-br/blog/por-que-a-ia-precisa-da-logica-humana-para-ser-realmente-util',
    blog07Custom: '/pt-br/blog/ia-sob-medida-para-o-processamento-de-documentos-juridicos',
    blog08AiAction: '/pt-br/blog/ia-em-acao-o-que-separa-uma-implementacao-de-sucesso-de-um-piloto',
    blog09Resources: '/pt-br/blog/ocr-avancado-o-que-e-como-funciona',
  },
  'en-GB': {
    home: '/en-gb/',
    product: '/en-gb/product',
    legalHelpAiNotaries: '/en-gb/documentoiq-notaries',
    legalHelpAiBanking: '/en-gb/documentoiq-banking',
    legalHelpAiLegal: '/en-gb/documentoiq-legal',
    howWeWork: '/en-gb/how-we-work',
    useCases: '/en-gb/use-cases',
    about: '/en-gb/about',
    contact: '/en-gb/contact',
    blog: '/en-gb/blog',
    privacy: '/en-gb/privacy',
    terms: '/en-gb/terms',
    cookies: '/en-gb/cookies',
    security: '/en-gb/security',
    partners: '/en-gb/partners',
    plans: '/en-gb/plans',
    blog00Idp: '/en-gb/blog/what-is-intelligent-document-processing-idp',
    blog01Invest: '/en-gb/blog/is-investing-in-custom-ai-worth-it',
    blog02Solutions: '/en-gb/blog/custom-ai-solutions-how-to-power-up-your-business',
    blog03Future: '/en-gb/blog/the-future-of-legal-work-how-ai-is-transforming-document-management',
    blog04Beyond: '/en-gb/blog/beyond-the-ai-model-war-why-application-led-ai-wins-in-2026',
    blog05Procedure: '/en-gb/blog/how-documentoiq-is-transforming-legal-document-processing',
    blog06Human: '/en-gb/blog/why-ai-needs-human-logic-to-be-truly-useful',
    blog07Custom: '/en-gb/blog/tailored-ai-for-legal-document-processing',
    blog08AiAction: '/en-gb/blog/ai-in-action-what-separates-implementation-from-pilot',
    blog09Resources: '/en-gb/blog/advanced-ocr-what-it-is-how-it-works',
  },
} as const

export type RouteKey = keyof typeof routeMappings.en

export const routeKeys = Object.keys(routeMappings.en) as RouteKey[]

/** Language of a pathname, from its first segment. */
export function languageFromPath(pathname: string): SupportedLanguage {
  const first = pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (first === 'es') return 'es'
  if (first === 'pt-br') return 'pt-BR'
  if (first === 'en-gb') return 'en-GB'
  return 'en'
}

function normalizePath(pathname: string): string {
  const lower = pathname.toLowerCase()
  return lower.length > 1 && lower.endsWith('/') ? lower.slice(0, -1) : lower
}

/** Finds the route key of a pathname in its language, or null if unknown. */
export function findRouteKey(pathname: string): RouteKey | null {
  const lang = languageFromPath(pathname)
  const target = normalizePath(pathname)
  for (const key of routeKeys) {
    if (normalizePath(routeMappings[lang][key]) === target) return key
  }
  return null
}

/** Absolute URL of a route in a language. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}
