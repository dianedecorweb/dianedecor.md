import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import CtaBand from '@/components/home/CtaBand'
import Container from '@/components/layout/Container'
import BeforeAfter from '@/components/portfolio/BeforeAfter'
import Lightbox from '@/components/portfolio/Lightbox'
import JsonLd, { breadcrumbSchema } from '@/components/seo/JsonLd'
import { getDictionary } from '@/i18n'
import { Link } from '@/i18n/client'
import { alternatesFor, localePath } from '@/i18n/config'
import { getProjectBySlug, getProjectNeighbours, getProjectSlugs } from '@/lib/queries'

// ISR: paginile publice se regenerează la 5 minute după prima cerere care le găsește expirate.
export const revalidate = 300

export async function generateStaticParams() {
  const projects = await getProjectSlugs()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params
  const t = getDictionary(lang)
  const project = await getProjectBySlug(slug, lang)

  if (!project) return { title: t.project.unavailable }

  const title = `${project.title} — ${project.category.name}`
  return {
    title,
    description: t.portfolio.projectMetaDescription(project.title, project.category.name),
    alternates: alternatesFor(lang, `/portofoliu/${project.slug}`),
    openGraph: {
      type: 'article',
      title,
      url: localePath(lang, `/portofoliu/${project.slug}`),
      images: [{ url: project.coverImage, alt: project.title }],
    },
    // Fără asta, X/Twitter moștenește titlul și poza generale ale site-ului.
    twitter: { card: 'summary_large_image', title, images: [project.coverImage] },
  }
}

/** Numele, categoria și pozele. Fără descrieri, date sau prețuri. */
export default async function ProjectPage({ params }) {
  const { lang, slug } = await params
  const t = getDictionary(lang)
  const project = await getProjectBySlug(slug, lang)

  if (!project) notFound()

  const neighbours = await getProjectNeighbours(project.category.slug, project.slug, lang)

  const crumbs = [
    { label: t.common.home, href: '/' },
    { label: t.portfolio.title, href: '/portofoliu' },
    { label: project.category.name, href: `/portofoliu/categorie/${project.category.slug}` },
    { label: project.title, href: `/portofoliu/${project.slug}` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs, lang)} />

      <Container className="pt-14 pb-10 text-center md:pt-20">
        <Link
          href={`/portofoliu/categorie/${project.category.slug}`}
          className="eyebrow inline-flex min-h-11 items-center hover:text-accent-deep"
        >
          {project.category.name}
        </Link>
        <h1 className="mt-2">{project.title}</h1>
      </Container>

      {project.beforeImage ? (
        <Container className="pb-12">
          <h2 className="sr-only">{t.project.beforeAfter}</h2>
          <BeforeAfter before={project.beforeImage} after={project.coverImage} title={project.title} />
        </Container>
      ) : null}

      <Container className="pb-20 md:pb-28">
        <h2 className="sr-only">{t.project.gallery}</h2>
        <Lightbox images={project.images} projectTitle={`${project.title}, ${project.category.name.toLowerCase()}`} />
      </Container>

      {neighbours.previous || neighbours.next ? (
        <Container className="pb-20 md:pb-28">
          <nav aria-label={t.project.neighbours} className="flex justify-between gap-4 border-t border-line pt-8">
            {neighbours.previous ? (
              <Link
                href={`/portofoliu/${neighbours.previous.slug}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.08em] uppercase hover:text-accent-deep"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span className="sr-only">{t.project.previous}: </span>
                {neighbours.previous.title}
              </Link>
            ) : (
              <span />
            )}
            {neighbours.next ? (
              <Link
                href={`/portofoliu/${neighbours.next.slug}`}
                className="inline-flex min-h-11 items-center gap-2 text-right text-sm tracking-[0.08em] uppercase hover:text-accent-deep"
              >
                <span className="sr-only">{t.project.next}: </span>
                {neighbours.next.title}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </Container>
      ) : null}

      <CtaBand t={t} />
    </>
  )
}
