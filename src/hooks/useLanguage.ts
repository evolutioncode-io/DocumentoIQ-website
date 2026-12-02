import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'

import { supportedLanguages, type SupportedLanguage } from '../utils/i18n'
import { findRouteKey, routeMappings, type RouteKey } from '../routes'




/**
 * Normalizes language codes to our supported set.
 * e.g., 'en-US' -> 'en', 'es-MX' -> 'es', 'pt' -> 'pt-BR'
 */
export function normalizeLanguage(lang: string | undefined | null): SupportedLanguage {
  if (!lang) return 'en'
  const lower = lang.toLowerCase()
  if (lower === 'en-gb') return 'en-GB'
  if (lower.startsWith('es')) return 'es'
  if (lower.startsWith('pt')) return 'pt-BR'
  return 'en'
}

export function useLanguage() {
  const { i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language)



  const changeLanguage = (newLang: SupportedLanguage) => {
    // Navigate to the same page in the new language (home if unknown)
    const routeKey = findRouteKey(location.pathname) ?? 'home'
    i18n.changeLanguage(newLang)
    navigate(routeMappings[newLang][routeKey])
  }

  const getLocalizedRoute = (routeKey: RouteKey): string => {
    return routeMappings[currentLanguage][routeKey]
  }

  return {
    currentLanguage,
    changeLanguage,
    getLocalizedRoute,
    supportedLanguages,
  }
}

