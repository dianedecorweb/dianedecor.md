import { getDictionary } from '@/i18n'
import { alternatesFor, localePath } from '@/i18n/config'
import { siteConfig } from '@/lib/site-config'

/**
 * Metadatele unei pagini obișnuite. Next înlocuiește `openGraph` cu totul, nu îl
 * completează, deci fără el fiecare pagină distribuită ar purta titlul primei pagini.
 */
export function pageMetadata(lang, path, { title, description }) {
  const { meta } = getDictionary(lang)
  const image = { url: '/images/og-image.jpg', width: 1200, height: 630, alt: siteConfig.name }

  return {
    title,
    description,
    alternates: alternatesFor(lang, path),
    openGraph: {
      type: 'website',
      locale: meta.locale,
      siteName: siteConfig.name,
      title,
      description,
      url: localePath(lang, path),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
