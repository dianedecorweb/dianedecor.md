import { getImageProps } from 'next/image'

import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'

const heroImage = { alt: '', sizes: '100vw', quality: 75 }
const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({ ...heroImage, src: '/images/hero-flori.jpg', width: 2400, height: 1350 })
const { props: mobileImage } = getImageProps({
  ...heroImage,
  src: '/images/hero-flori-portret.jpg',
  width: 1200,
  height: 2054,
})

export default function Hero({ t }) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative -mt-20 flex min-h-svh items-start overflow-hidden bg-ivory pt-20 lg:items-center"
    >
      {/*
        Două cadre ale aceleiași fotografii, nu unul singur întins.
        Un ecran de telefon e aproape de două ori mai înalt decât lat; o
        panoramă tăiată acolo lasă o fâșie îngustă din mijloc, în care nu se mai
        înțelege ce se vede. Sub 1024px se încarcă un cadru vertical, croit din
        sursă — pragul nu e la 768 pentru că o tabletă ținută vertical pierde
        mai bine de jumătate din panoramă. `<picture>` alege unul singur, deci nu se descarcă amândouă.
      */}
      {/* Prin optimizatorul de imagini: WebP la lățimea ecranului, nu JPEG-ul
          întreg: e imaginea care întârzie cel mai mult prima pagină. */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...mobileImage}
          alt=""
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </picture>
      <div aria-hidden="true" className="hero-veil absolute inset-0" />

      <Container className="relative py-12 sm:py-20 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <p className="hero-eyebrow eyebrow text-ink-soft">{t.home.heroEyebrow}</p>

          <h1 id="hero-title" className="text-balance">
            {t.home.heroTitle}
          </h1>

          <p className="max-w-md text-balance text-lg text-ink-soft">{t.home.heroText}</p>

          <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button href="/portofoliu" variant="primary">
              {t.home.heroPortfolio}
            </Button>
            <Button href="/contact" variant="secondary" className="bg-ivory/70">
              {t.home.heroContact}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
