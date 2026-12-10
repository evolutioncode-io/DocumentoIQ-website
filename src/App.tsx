import { lazy, Suspense, type ReactElement } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import Layout from './components/Layout'
import LocalizedRoutes from './components/LocalizedRoutes'
import ScrollToTop from './components/ScrollToTop'


// Lazy load pages for better code splitting and performance
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Blog = lazy(() => import('./pages/Blog'))
const Contact = lazy(() => import('./pages/Contact'))
const Product = lazy(() => import('./pages/Product'))
const DocumentoIqBanking = lazy(() => import('./pages/LegalHelpAiBanking'))
const DocumentoIqLegal = lazy(() => import('./pages/LegalHelpAiLegal'))
const DocumentoIqNotaries = lazy(() => import('./pages/LegalHelpAiNotaries'))
const UseCases = lazy(() => import('./pages/UseCases'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const Cookies = lazy(() => import('./pages/Cookies'))
const Security = lazy(() => import('./pages/Security'))
const Partners = lazy(() => import('./pages/Partners'))
const Plans = lazy(() => import('./pages/Plans'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const HowWeWork = lazy(() => import('./pages/HowWeWork'))
import { blogPosts } from './blogPosts'
import { languagePrefixes, routeMappings, type RouteKey } from './routes'
import { supportedLanguages } from './utils/i18n'
import { usePageMetadata } from './hooks/usePageMetadata'

// Loading component for Suspense
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-app">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 mb-4 border-ui"></div>
        <p className="text-body">Loading...</p>
      </div>
    </div>
  )
}

function NotFound() {
  const location = useLocation()
  const normalizedPath = location.pathname.toLowerCase()
  const isSpanish = normalizedPath.startsWith('/es/') || normalizedPath === '/es'
  const isPortuguese = normalizedPath.startsWith('/pt-br/') || normalizedPath === '/pt-br'
  const isBritish = normalizedPath.startsWith('/en-gb/') || normalizedPath === '/en-gb'
  usePageMetadata({ title: 'Page not found | DocumentoIQ', noindex: true })

  return (
    <div className="py-24 text-center px-6">
      <h1 className="text-3xl font-semibold text-heading mb-4">
        {isSpanish ? 'Página no encontrada' : isPortuguese ? 'Página não encontrada' : 'Page not found'}
      </h1>
      <p className="text-body mb-6">
        {isSpanish
          ? 'La página que buscas no existe o fue movida.'
          : isPortuguese
            ? 'A página que você procura não existe ou foi movida.'
            : 'The page you are looking for does not exist or has been moved.'}
      </p>
      <a href={isSpanish ? '/es/' : isPortuguese ? '/pt-br/' : isBritish ? '/en-gb/' : '/'} className="link font-semibold">
        {isSpanish ? 'Volver al inicio' : isPortuguese ? 'Voltar ao início' : 'Go back home'}
      </a>
    </div>
  )
}

const pageElements: Partial<Record<RouteKey, ReactElement>> = {
  home: <Home />,
  product: <Product />,
  legalHelpAiNotaries: <DocumentoIqNotaries />,
  legalHelpAiBanking: <DocumentoIqBanking />,
  legalHelpAiLegal: <DocumentoIqLegal />,
  howWeWork: <HowWeWork />,
  useCases: <UseCases />,
  blog: <Blog />,
  about: <About />,
  contact: <Contact />,
  privacy: <Privacy />,
  terms: <Terms />,
  cookies: <Cookies />,
  security: <Security />,
  partners: <Partners />,
  plans: <Plans />,
}
for (const post of blogPosts) {
  pageElements[post.routeKey] = <BlogPost post={post} />
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ScrollToTop />
      <Routes>
        {supportedLanguages.map((lang) => {
          const prefix = languagePrefixes[lang]
          return (
            <Route key={lang} path={prefix || '/'} element={<LocalizedRoutes />}>
              <Route element={<Layout />}>
                {(Object.entries(pageElements) as Array<[RouteKey, ReactElement]>).map(([key, element]) =>
                  key === 'home' ? (
                    <Route key={key} index element={element} />
                  ) : (
                    <Route key={key} path={routeMappings[lang][key].slice(prefix.length + 1)} element={element} />
                  ),
                )}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Route>
          )
        })}
      </Routes>
    </Suspense>
  )
}

export default App
