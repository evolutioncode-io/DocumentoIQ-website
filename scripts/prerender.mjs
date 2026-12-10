/**
 * Prerenders every public route (all languages) to static HTML after
 * `vite build`, so crawlers and the first paint get real content instead
 * of an empty <div id="root">. Also writes sitemap.xml from the same route
 * table, so it never drifts from the app.
 *
 * Inputs:  dist/ (client build, with .vite/manifest.json)
 *          dist-ssr/entry-server.js (vite build --ssr src/entry-server.tsx)
 * Outputs: dist/<route>/index.html, dist/spa.html (fallback), dist/sitemap.xml
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const { render, routeMappings, routeKeys, supportedLanguages, blogPosts, SITE_URL } = server

const template = await readFile(join(distDir, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(join(distDir, '.vite', 'manifest.json'), 'utf8'))

// Page component of each route, to preload its chunk.
const pageFiles = {
  home: 'Home', product: 'Product', legalHelpAiNotaries: 'LegalHelpAiNotaries',
  legalHelpAiBanking: 'LegalHelpAiBanking', legalHelpAiLegal: 'LegalHelpAiLegal', howWeWork: 'HowWeWork', useCases: 'UseCases',
  blog: 'Blog', about: 'About', contact: 'Contact', privacy: 'Privacy', terms: 'Terms',
  cookies: 'Cookies', security: 'Security', partners: 'Partners', plans: 'Plans',
}

const entryChunk = manifest['index.html']
const entryFiles = new Set([entryChunk.file, ...collectImports('index.html')])

function collectImports(key, seen = new Set()) {
  for (const dep of manifest[key]?.imports ?? []) {
    if (seen.has(dep)) continue
    seen.add(dep)
    collectImports(dep, seen)
  }
  return [...seen].map((k) => manifest[k].file)
}

function preloadTags(routeKey) {
  const page = routeKey.startsWith('blog') && routeKey !== 'blog' ? 'BlogPost' : pageFiles[routeKey]
  const key = `src/pages/${page}.tsx`
  if (!manifest[key]) return ''
  const files = [manifest[key].file, ...collectImports(key)].filter((f) => !entryFiles.has(f))
  return files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join('\n    ')
}

const HEAD_RE = /<!--head-meta:start-->[\s\S]*?<!--head-meta:end-->/

function outputPath(urlPath) {
  const clean = urlPath.replace(/^\/+|\/+$/g, '')
  return clean ? join(distDir, clean, 'index.html') : join(distDir, 'index.html')
}

let count = 0
for (const lang of supportedLanguages) {
  for (const key of routeKeys) {
    const url = routeMappings[lang][key]
    const { html, headHtml, resources } = await render(url)
    if (!headHtml) throw new Error(`No metadata rendered for ${url}`)
    const state = `<script>window.__I18N__=${JSON.stringify(resources).replace(/</g, '\\u003c')}</script>`
    const page = template
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace(HEAD_RE, `${headHtml}\n    ${preloadTags(key)}`)
      .replace('<!--app-html-->', html)
      .replace('<!--app-state-->', state)
    const file = outputPath(url)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, page)
    count++
  }
}

// SPA fallback for unknown URLs (vercel.json rewrites to it): empty root.
await writeFile(
  join(distDir, 'spa.html'),
  template.replace('<!--app-html-->', '').replace('<!--app-state-->', '').replace(/<!--head-meta:(start|end)-->/g, ''),
)

// sitemap.xml with hreflang alternates for every route.
const today = new Date().toISOString().slice(0, 10)
const lastmodByKey = Object.fromEntries(blogPosts.map((p) => [p.routeKey, p.dateModified]))
const hreflang = { en: 'en-US', 'en-GB': 'en-GB', es: 'es', 'pt-BR': 'pt-BR' }
const urls = []
for (const key of routeKeys) {
  const alternates = [
    ...supportedLanguages.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${hreflang[l]}" href="${SITE_URL}${routeMappings[l][key]}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${routeMappings.en[key]}" />`,
  ].join('\n')
  for (const lang of supportedLanguages) {
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${routeMappings[lang][key]}</loc>\n    <lastmod>${lastmodByKey[key] ?? today}</lastmod>\n${alternates}\n  </url>`,
    )
  }
}
await writeFile(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${count} pages + spa.html + sitemap.xml (${urls.length} URLs)`)
