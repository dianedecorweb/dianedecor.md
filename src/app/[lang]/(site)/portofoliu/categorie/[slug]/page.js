import { notFound } from 'next/navigation'
import { ImageOff } from 'lucide-react'

import CtaBand from '@/components/home/CtaBand'
import Container from '@/components/layout/Container'
import CategoryFilter from '@/components/portfolio/CategoryFilter'
import ProjectGrid from '@/components/portfolio/ProjectGrid'
import JsonLd, { breadcrumbSchema } from '@/components/seo/JsonLd'
import EmptyState from '@/components/ui/EmptyState'
import { getDictionary } from '@/i18n'
import { pageMetadata } from '@/i18n/metadata'
import { getCategories, getProjectsByCategory } from '@/lib/queries'

// ISR: paginile publice se regenerează la 5 minute după prima cerere care le găsește expirate.
export const revalidate = 300

/** O pagină statică pe categorie, cu titlul și intrarea ei în sitemap. */
export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params
  const t = getDictionary(lang)
  const categories = await getCategories(lang)
  const category = categories.find((entry) => entry.slug === slug)

  if (!category) return { title: t.portfolio.categoryUnavailable }

  return pageMetadata(lang, `/portofoliu/categorie/${category.slug}`, {
    title: t.portfolio.categoryMetaTitle(category),
    description: t.portfolio.categoryMetaDescription(category),
  })
}

export default async function PortfolioCategoryPage({ params }) {
  const { lang, slug } = await params
  const t = getDictionary(lang)
  const [categories, projects] = await Promise.all([
    getCategories(lang),
    getProjectsByCategory(slug, lang),
  ])

  const category = categories.find((entry) => entry.slug === slug)
  if (!category) notFound()

  const crumbs = [
    { label: t.common.home, href: '/' },
    { label: t.portfolio.title, href: '/portofoliu' },
    { label: category.name, href: `/portofoliu/categorie/${category.slug}` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs, lang)} />

      <Container className="pt-16 pb-20 md:pt-20 md:pb-28">
        <h1 className="text-center">{category.name}</h1>

        <div className="mt-8 border-y border-line py-5">
          <CategoryFilter categories={categories} activeSlug={slug} t={t} />
        </div>

        <div className="mt-12">
          <h2 className="sr-only">{t.portfolio.title}</h2>
          {projects.length > 0 ? (
            <ProjectGrid projects={projects} t={t} />
          ) : (
            <EmptyState
              icon={ImageOff}
              title={t.portfolio.emptyTitle}
              actionLabel={t.portfolio.emptyAction}
              actionHref="/portofoliu"
            />
          )}
        </div>
      </Container>

      <CtaBand t={t} />
    </>
  )
}
