import { Clock, MapPin, Phone } from 'lucide-react'

import Logo from '@/components/brand/Logo'
import { FacebookIcon, InstagramIcon } from '@/components/brand/SocialIcons'
import Container from '@/components/layout/Container'
import { Link } from '@/i18n/client'
import { siteConfig } from '@/lib/site-config'

function ColumnTitle({ children }) {
  return <h2 className="font-sans text-xs tracking-[0.14em] text-ivory/60 uppercase">{children}</h2>
}

const socialClasses =
  'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] border border-ivory/40 text-ivory'

export default function Footer({ t }) {
  return (
    <footer className="bg-ink text-ivory">
      <Container className="grid gap-x-8 gap-y-8 border-t border-ivory/15 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo variant="light" className="h-12 sm:h-14" />
          <div className="mt-2 flex items-center gap-3">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialClasses}>
              <InstagramIcon size={20} />
            </a>
            <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={socialClasses}>
              <FacebookIcon size={20} />
            </a>
          </div>
        </div>

        <nav aria-label={t.layout.footerNav} className="flex flex-col gap-4">
          <ColumnTitle>{t.footer.navigation}</ColumnTitle>
          <ul className="flex flex-col text-sm">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-ivory/80 transition-colors duration-200 ease-out hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <ColumnTitle>{t.footer.contact}</ColumnTitle>
          <ul className="flex flex-col gap-1 text-sm text-ivory/80">
            <li className="flex items-start gap-3 py-1">
              <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>{t.footer.address}</span>
            </li>
            <li className="flex items-start gap-3 py-1">
              <Clock size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>{t.footer.workingHours}</span>
            </li>
            <li>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex min-h-11 items-center gap-3 transition-colors duration-200 ease-out hover:text-ivory"
              >
                <Phone size={16} aria-hidden="true" className="shrink-0" />
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/15">
        <Container className="py-6 text-sm text-ivory/60">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
          </p>
        </Container>
      </div>
    </footer>
  )
}
