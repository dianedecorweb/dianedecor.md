import { LOCALES, localePath } from '@/i18n/config'
import { getCategories, getProjectSlugs } from '@/lib/queries'
import { getSiteUrl } from '@/lib/site-config'

// Generat la fiecare cerere: lista e mereu exactă și nu depinde de faptul că
// fiecare rută de scriere din panou își amintește să-l reîmprospăteze. Google
// îl cere de câteva ori pe zi, deci o citire din bază de fiecare dată nu costă.
export const dynamic = 'force-dynamic'

const STATIC_ROUTES = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/portofoliu', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/recenzii', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
]

export default async function sitemap() {
  const siteUrl = getSiteUrl()
  const [projects, categories] = await Promise.all([getProjectSlugs(), getCategories()])

  const routes = [
    ...STATIC_ROUTES,
    ...categories.map((category) => ({
      path: `/portofoliu/categorie/${category.slug}`,
      priority: 0.8,
      changeFrequency: 'weekly',
    })),
    ...projects.map((project) => ({
      path: `/portofoliu/${project.slug}`,
      lastModified: project.updatedAt,
      // Fotografiile ajung astfel și în Google Imagini.
      images: [...new Set([project.coverImage, ...project.images])].map((src) => new URL(src, siteUrl).href.replaceAll('&', '&amp;')),
      priority: 0.7,
      changeFrequency: 'monthly',
    })),
  ]

  // Fiecare pagină o dată pe limbă, cu legătura spre varianta celeilalte limbi.
  return routes.flatMap(({ path, lastModified, images, priority, changeFrequency }) => {
    const languages = Object.fromEntries(LOCALES.map((lang) => [lang, `${siteUrl}${localePath(lang, path)}`]))
    return LOCALES.map((lang) => ({
      url: languages[lang],
      // Doar unde știm data reală: una mereu „azi” îl învață pe Google s-o ignore.
      lastModified,
      images,
      changeFrequency,
      priority,
      alternates: { languages },
    }))
  })
}
