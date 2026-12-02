import hero00 from './assets/blog_images/00_art.webp'
import hero00Sm from './assets/blog_images/00_art-640.webp'
import hero01 from './assets/blog_images/01_art.webp'
import hero01Sm from './assets/blog_images/01_art-640.webp'
import hero02 from './assets/blog_images/02_art.webp'
import hero02Sm from './assets/blog_images/02_art-640.webp'
import hero03 from './assets/blog_images/03_art.webp'
import hero03Sm from './assets/blog_images/03_art-640.webp'
import hero04 from './assets/blog_images/04_art.webp'
import hero04Sm from './assets/blog_images/04_art-640.webp'
import hero05 from './assets/blog_images/05_art.webp'
import hero05Sm from './assets/blog_images/05_art-640.webp'
import hero06 from './assets/blog_images/06_art.webp'
import hero06Sm from './assets/blog_images/06_art-640.webp'
import hero07 from './assets/blog_images/07_art.webp'
import hero07Sm from './assets/blog_images/07_art-640.webp'
import hero08 from './assets/blog_images/08_art.webp'
import hero08Sm from './assets/blog_images/08_art-640.webp'
import hero09 from './assets/blog_images/09_art.webp'
import hero09Sm from './assets/blog_images/09_art-640.webp'
import type { RouteKey } from './routes'

export type BlogPostConfig = {
  routeKey: RouteKey
  contentNamespace: string
  metadataNamespace: string
  /** Hero image: 1024px and 640px WebP (source art is 1264x848). */
  hero: { src: string; srcSmall: string; width: number; height: number }
  /** 1200x630 share image in /public/og. */
  ogImage: string
  datePublished: string
  dateModified: string
}

const hero = (src: string, srcSmall: string) => ({ src, srcSmall, width: 1024, height: 687 })

export const blogPosts: BlogPostConfig[] = [
  { routeKey: 'blog00Idp', contentNamespace: 'blog_00_IDP', metadataNamespace: 'meta_00_IDP', hero: hero(hero00, hero00Sm), ogImage: '/og/blog-00.jpg', datePublished: '2026-01-21', dateModified: '2026-04-27' },
  { routeKey: 'blog01Invest', contentNamespace: 'blog_01_invest', metadataNamespace: 'meta_01_invest', hero: hero(hero01, hero01Sm), ogImage: '/og/blog-01.jpg', datePublished: '2026-01-21', dateModified: '2026-04-22' },
  { routeKey: 'blog02Solutions', contentNamespace: 'blog_02_solutions', metadataNamespace: 'meta_02_solutions', hero: hero(hero02, hero02Sm), ogImage: '/og/blog-02.jpg', datePublished: '2026-01-21', dateModified: '2026-04-22' },
  { routeKey: 'blog03Future', contentNamespace: 'blog_03_future', metadataNamespace: 'meta_03_future', hero: hero(hero03, hero03Sm), ogImage: '/og/blog-03.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog04Beyond', contentNamespace: 'blog_04_beyond', metadataNamespace: 'meta_04_beyond', hero: hero(hero04, hero04Sm), ogImage: '/og/blog-04.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog05Procedure', contentNamespace: 'blog_05_procedure', metadataNamespace: 'meta_05_procedure', hero: hero(hero05, hero05Sm), ogImage: '/og/blog-05.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog06Human', contentNamespace: 'blog_06_human', metadataNamespace: 'meta_06_human', hero: hero(hero06, hero06Sm), ogImage: '/og/blog-06.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog07Custom', contentNamespace: 'blog_07_custom', metadataNamespace: 'meta_07_custom', hero: hero(hero07, hero07Sm), ogImage: '/og/blog-07.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog08AiAction', contentNamespace: 'blog_08_ai_action', metadataNamespace: 'meta_08_ai_action', hero: hero(hero08, hero08Sm), ogImage: '/og/blog-08.jpg', datePublished: '2026-01-23', dateModified: '2026-04-22' },
  { routeKey: 'blog09Resources', contentNamespace: 'blog_09_resources', metadataNamespace: 'meta_09_resources', hero: hero(hero09, hero09Sm), ogImage: '/og/blog-09.jpg', datePublished: '2026-02-26', dateModified: '2026-04-22' },
]
