import {
  categories as rawCategories,
  services as rawServices,
  serviceCoverPath,
} from '@/lib/content'

/**
 * `src/lib/content.js` shaped exactly like the records Prisma returns, so
 * components cannot tell whether a page was rendered from MongoDB or from the
 * bundled content. Built once at module load.
 */

const seededAt = new Date('2026-01-01T00:00:00.000Z')

// Ordinea cerută de studio: „Cerere în căsătorie” ultima, fără „Cununie în aer
// liber”. Aceeași ordine ca în baza de date, dacă aceasta nu răspunde.
const CATEGORY_ORDER = ['nunti', 'cumetrii', 'aniversari', 'decor-de-craciun', 'evenimente-corporative', 'cerere-in-casatorie']

export const categories = CATEGORY_ORDER.map((slug) => rawCategories.find((category) => category.slug === slug)).filter(Boolean).map((category) => ({
  name: category.name,
  slug: category.slug,
  description: category.description,
  published: true,
}))

// Proiectele și recenziile demo nu mai apar nicăieri, nici când baza de date
// nu răspunde: site-ul se predă curat, doar cu lucrări reale adăugate din panou.
export const projects = []

export const featuredProjects = []

export const services = rawServices.map((service) => ({
  slug: service.slug,
  title: service.title,
  shortDescription: service.shortDescription,
  description: service.description,
  icon: service.icon,
  features: service.features,
  coverImage: serviceCoverPath(service.slug),
  priceFrom: service.priceFrom,
  updatedAt: seededAt,
}))

export const testimonials = []
