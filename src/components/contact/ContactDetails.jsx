import { Clock, MapPin, Phone } from 'lucide-react'

import ChannelButtons from '@/components/contact/ChannelButtons'
import { siteConfig } from '@/lib/site-config'

function DetailRow({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4 border-b border-line py-4">
      <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
      <div className="flex flex-col gap-1">
        <span className="eyebrow">{label}</span>
        <span className="text-ink">{children}</span>
      </div>
    </li>
  )
}

/** Adresa, programul, telefonul și butoanele de mesaj. */
export default function ContactDetails({ t }) {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`

  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-col border-t border-line">
        <DetailRow icon={MapPin} label={t.contact.address}>
          {t.footer.address}
          <a
            href={mapHref}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-accent-deep"
          >
            {t.contact.map}
          </a>
        </DetailRow>

        <DetailRow icon={Clock} label={t.contact.hours}>
          {t.footer.workingHours}
        </DetailRow>

        <DetailRow icon={Phone} label={t.contact.phone}>
          <a href={siteConfig.phoneHref} className="inline-flex min-h-11 items-center hover:text-accent-deep">
            {siteConfig.phone}
          </a>
        </DetailRow>
      </ul>

      <ChannelButtons source="pagina" />
    </div>
  )
}
