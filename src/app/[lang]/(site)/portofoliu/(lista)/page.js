import CtaBand from '@/components/home/CtaBand'
import Container from '@/components/layout/Container'
import CategoryFilter from '@/components/portfolio/CategoryFilter'
import ProjectGrid from '@/components/portfolio/ProjectGrid'
import { getDictionary } from '@/i18n'
import { Link } from '@/i18n/client'
import { alternatesFor } from '@/i18n/config'
import { getCategories, getProjectsByCategory } from '@/lib/queries'

// ISR: paginile publice se regenerează la 5 minute după prima cerere care le găsește expirate.
export const revalidate = 300

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getDictionary(lang)
  return {
    title: t.portfolio.metaTitle,
    description: t.portfolio.metaDescription,
    alternates: alternatesFor(lang, '/portofoliu'),
  }
}

/**
 * Tot portofoliul, câte o secțiune pe categorie (Nunți, Cumetrii...), cu poza și
 * numele sub ea. Filtrul duce la `/portofoliu/categorie/[slug]`, prerandată.
 */
export default async function PortfolioPage({ params }) {
  const t = getDictionary((await params).lang)
  const [categories, projects] = await Promise.all([
    getCategories(t.lang),
    getProjectsByCategory(null, t.lang),
  ])
  const sections = categories
    .map((category) => ({
      category,
      projects: projects.filter((project) => project.category.slug === category.slug),
    }))
    .filter((section) => section.projects.length > 0)

  return (
    <>
      <Container className="pt-16 pb-20 md:pt-20 md:pb-28">
        <h1 className="text-center">{t.portfolio.title}</h1>

        <div className="mt-8 border-y border-line py-5">
          <CategoryFilter categories={categories} activeSlug={null} t={t} />
        </div>

        {sections.length === 0 ? <p className="mt-12 text-center text-muted">{t.portfolio.emptyAll}</p> : null}

        <div className="mt-12 flex flex-col gap-16 md:gap-20">
          {sections.map(({ category, projects: items }, index) => (
            <section key={category.slug} aria-labelledby={`categorie-${category.slug}`}>
              <h2
                id={`categorie-${category.slug}`}
                className="text-center font-sans text-sm font-medium tracking-[0.24em] uppercase"
              >
                <Link href={`/portofoliu/categorie/${category.slug}`} className="inline-flex min-h-11 items-center hover:text-accent-deep">
                  {category.name}
                </Link>
              </h2>
              <div className="mt-8">
                <ProjectGrid projects={items} t={t} eagerCount={index === 0 ? 2 : 0} />
              </div>
            </section>
          ))}
        </div>
      </Container>

      <CtaBand t={t} />
    </>
  )
}
