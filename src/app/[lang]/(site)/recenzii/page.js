import CtaBand from '@/components/home/CtaBand'
import TestimonialsSlider from '@/components/home/TestimonialsSlider'
import Container from '@/components/layout/Container'
import { getDictionary } from '@/i18n'
import { alternatesFor } from '@/i18n/config'
import { getFeaturedTestimonials } from '@/lib/queries'

// ISR: paginile publice se regenerează la 5 minute după prima cerere care le găsește expirate.
export const revalidate = 300

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getDictionary(lang)
  return {
    title: t.info.metaTitle,
    description: t.info.metaDescription,
    alternates: alternatesFor(lang, '/recenzii'),
  }
}

/** „Recenzii” (fostă „Info”, redenumită la cererea studioului), editate din panou. */
export default async function ReviewsPage({ params }) {
  const t = getDictionary((await params).lang)
  const testimonials = await getFeaturedTestimonials(50, t.lang)

  return (
    <>
      <Container className="pt-16 pb-20 md:pt-20 md:pb-28">
        <h1 className="text-center">{t.info.title}</h1>
        {testimonials.length > 0 ? (
          <div className="mx-auto max-w-4xl">
            <TestimonialsSlider testimonials={testimonials} />
          </div>
        ) : (
          <p className="mt-10 text-center text-muted">{t.info.empty}</p>
        )}
      </Container>

      <CtaBand t={t} />
    </>
  )
}
