import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom/server'

import App from './App'
import i18n, { i18nReady } from './utils/i18n'
import { languageFromPath } from './routes'
import { collectHead, renderHeadTags } from './hooks/usePageMetadata'

export { routeMappings, routeKeys, SITE_URL } from './routes'
export { blogPosts } from './blogPosts'
export { supportedLanguages } from './utils/i18n'

export type RenderResult = {
  html: string
  headHtml: string | null
  lang: string
  resources: Record<string, Record<string, unknown>>
}

type ReportNamespaces = { usedNamespaces: Record<string, boolean>; getUsedNamespaces(): string[] }

/** Renders one URL to static HTML, waiting for lazy pages and translations. */
export async function render(url: string): Promise<RenderResult> {
  await i18nReady
  const lang = languageFromPath(url)
  await i18n.changeLanguage(lang)
  const reporter = (i18n as unknown as { reportNamespaces?: ReportNamespaces }).reportNamespaces
  if (reporter) reporter.usedNamespaces = {}

  const headRef = collectHead()
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  const html = await new Response(prelude).text()

  // Inline only the namespaces the page used, for its language and fallback.
  const used = reporter?.getUsedNamespaces() ?? ['common']
  const resources: RenderResult['resources'] = {}
  for (const lng of new Set([lang, 'en'])) {
    for (const ns of used) {
      const bundle = i18n.getResourceBundle(lng, ns)
      if (bundle) (resources[lng] ??= {})[ns] = bundle
    }
  }
  return { html, headHtml: headRef.current ? renderHeadTags(headRef.current) : null, lang, resources }
}
