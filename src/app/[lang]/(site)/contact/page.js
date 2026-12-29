import { MessageCircle, Phone } from 'lucide-react'
import { Suspense } from 'react'

import ContactDetails from '@/components/contact/ContactDetails'
import ContactForm, { ContactFormFromUrl } from '@/components/contact/ContactForm'
import Container from '@/components/layout/Container'
import JsonLd, { localBusinessSchema } from '@/components/seo/JsonLd'
import { getDictionary } from '@/i18n'
import { pageMetadata } from '@/i18n/metadata'
import { siteConfig } from '@/lib/site-config'

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getDictionary(lang)
  return pageMetadata(lang, '/contact', { title: t.contact.metaTitle, description: t.contact.metaDescription })
}

/**
 * Statică: `?tip=` și `?din=` le citește formularul în browser. Până atunci se
 * vede același formular, gol, deci pagina nu sare la încărcare.
 */
export default async function ContactPage({ params }) {
  const t = getDictionary((await params).lang)

  return (
    <>
      <JsonLd data={localBusinessSchema(t)} />

      <Container className="pt-16 pb-24 md:pt-20 md:pb-32">
        <h1 className="text-center">{t.contact.title}</h1>

        <div className="mt-12 grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <ContactDetails t={t} />

          <div>
            <h2 className="text-2xl">{t.contact.formTitle}</h2>
            <div className="mt-8">
              <Suspense fallback={<ContactForm />}>
                <ContactFormFromUrl />
              </Suspense>
            </div>
          </div>
        </div>
      </Container>

      {/* Bara de apel, doar pe această pagină și doar pe ecrane mici. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-ivory/95 backdrop-blur-sm md:hidden">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex h-14 items-center justify-center gap-2 text-sm font-medium text-ink"
        >
          <Phone size={18} aria-hidden="true" />
          {t.contact.call}
        </a>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-14 items-center justify-center gap-2 border-l border-line bg-ink text-sm font-medium text-ivory"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {t.contact.whatsapp}
        </a>
      </div>
      <div aria-hidden="true" className="h-14 md:hidden" />
    </>
  )
}
