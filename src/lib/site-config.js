/**
 * Static studio data. Everything here is public information that never changes
 * per request, so it lives in code rather than in the database.
 */

export const siteConfig = {
  name: 'DianeDecor',
  legalName: 'DianeDecor',
  tagline: 'Studio de decor pentru evenimente',
  description:
    'Studio de decor pentru evenimente din Republica Moldova. Nunți, cumetrii, cereri în căsătorie, aniversări, cununii în aer liber, baloane cu heliu și chirie decor.',
  phone: '069 216 064',
  phoneHref: 'tel:+37369216064',
  whatsappHref: 'https://wa.me/37369216064',
  viberHref: 'viber://chat?number=%2B37369216064',
  email: 'diane.decor.web@gmail.com',
  emailHref: 'mailto:diane.decor.web@gmail.com',
  city: 'Chișinău',
  address: 'șos. Muncești 137, et. 4, Chișinău',
  streetAddress: 'șos. Muncești 137, et. 4',
  serviceArea: 'Chișinău și toată Republica Moldova',
  workingHours: 'Luni – Vineri, 09:00 – 18:00',
  socials: {
    instagram: 'https://www.instagram.com/dianedecor.md',
    facebook: 'https://www.facebook.com/share/18mYc1Fz3f/',
  },
  founded: 2016,
}

/** Domeniul final; dianedecor.md face 308 spre www, deci canonicul e www. */
export const PRODUCTION_URL = 'https://www.dianedecor.md'

export function getSiteUrl() {
  // Pe producția Vercel domeniul e fix: o variabilă rămasă pe adresa .vercel.app
  // ar trimite Google spre copia tehnică. Preview-urile și local folosesc .env.
  if (process.env.VERCEL_ENV === 'production') return PRODUCTION_URL
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
}

export const navigation = [
  { label: 'Acasă', href: '/' },
  { label: 'Portofoliu', href: '/portofoliu' },
  { label: 'Recenzii', href: '/recenzii' },
  { label: 'Contacte', href: '/contact' },
]

/**
 * Ce tip de eveniment se preselectează în formular când vizitatorul vine de pe
 * pagina unui serviciu (`/contact?tip=decor-nunta`). Legat de adresa
 * serviciului, nu de titlu: titlul se poate schimba din panou, adresa nu.
 */
export const serviceEventTypes = {
  'decor-nunta': 'Decor nuntă',
  'decor-cumetrie': 'Decor cumetrie',
  'cerere-in-casatorie': 'Cerere în căsătorie',
  'decor-aniversare': 'Decor aniversare',
  'cununie-in-aer-liber': 'Cununie în aer liber',
  'baloane-cu-heliu': 'Baloane cu heliu',
  'chirie-decor': 'Chirie decor',
}

export const eventTypeOptions = [
  'Decor nuntă',
  'Decor cumetrie',
  'Cerere în căsătorie',
  'Decor aniversare',
  'Cununie în aer liber',
  'Baloane cu heliu',
  'Chirie decor',
  'Altceva',
]

/** Feedback shown by the contact form and returned by POST /api/contact. */
export const formMessages = {
  success: 'Mulțumim! Am primit cererea ta. Te contactăm în cel mult 24 de ore.',
  error: 'Ceva nu a mers bine. Încearcă din nou sau sună-ne direct.',
  rateLimited: 'Ai trimis prea multe cereri. Încearcă din nou peste câteva minute.',
}
