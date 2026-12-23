import CtaBand from '@/components/home/CtaBand'
import Hero from '@/components/home/Hero'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/layout/SectionHeading'
import ProjectGrid from '@/components/portfolio/ProjectGrid'
import JsonLd, { localBusinessSchema, websiteSchema } from '@/components/seo/JsonLd'
import Button from '@/components/ui/Button'
import { getDictionary } from '@/i18n'
import { alternatesFor } from '@/i18n/config'
import { getFeaturedProjects } from '@/lib/queries'

// ISR: paginile publice se regenerează la 5 minute după prima cerere care le găsește expirate.
export const revalidate = 300

export async function generateMetadata({ params }) {
  const { lang } = await params
  return { alternates: alternatesFor(lang, '/') }
}

export default async function HomePage({ params }) {
  const t = getDictionary((await params).lang)
  const projects = await getFeaturedProjects(8, t.lang)

  return (
    <>
      <JsonLd data={websiteSchema(t)} />
      <JsonLd data={localBusinessSchema(t)} />

      <Hero t={t} />

      {projects.length > 0 ? (
        <Section labelledBy="featured-title">
          <SectionHeading id="featured-title" title={t.portfolio.title} align="center" />
          <div className="mt-10">
            <ProjectGrid projects={projects} t={t} eagerCount={0} />
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/portofoliu" variant="secondary">
              {t.home.seeAll}
            </Button>
          </div>
        </Section>
      ) : null}

      <CtaBand t={t} />
    </>
  )
}
