import { Phone, Send } from 'lucide-react'

import { InstagramIcon, ViberIcon, WhatsAppIcon } from '@/components/brand/SocialIcons'
import { siteConfig } from '@/lib/site-config'

/**
 * Cum se poate lua legătura cu studioul, în ordinea cerută de studio: un apel,
 * mesaj pe Instagram, WhatsApp sau Viber și, la final, „Cere o ofertă" (cere
 * cel mai mult de la vizitator). Aceeași listă în fereastra de la intrare, în
 * butonul flotant și pe pagina de contact; acolo formularul e chiar pe pagină,
 * deci fără `withOffer`. Textele vin din dicționar (`t.channels`).
 *
 * `ig.me/m/<user>` deschide direct conversația, nu profilul.
 */
const instagramHandle = siteConfig.socials.instagram.replace(/\/+$/, '').split('/').pop()

export const contactChannels = (t, { withOffer = false } = {}) => [
  {
    key: 'phone',
    href: siteConfig.phoneHref,
    label: t.call,
    shortLabel: t.callWithNumber(siteConfig.phone),
    detail: siteConfig.phone,
    icon: Phone,
    tone: 'bg-pastel-sage hover:bg-pastel-sage-deep',
  },
  {
    key: 'instagram',
    href: `https://ig.me/m/${instagramHandle}`,
    label: t.instagram,
    detail: `@${instagramHandle}`,
    icon: InstagramIcon,
    tone: 'bg-pastel-rose hover:bg-pastel-rose-deep',
    external: true,
  },
  {
    key: 'whatsapp',
    href: siteConfig.whatsappHref,
    label: t.whatsapp,
    detail: siteConfig.phone,
    icon: WhatsAppIcon,
    tone: 'bg-pastel-mint hover:bg-pastel-mint-deep',
    external: true,
  },
  {
    key: 'viber',
    href: siteConfig.viberHref,
    label: t.viber,
    detail: siteConfig.phone,
    icon: ViberIcon,
    tone: 'bg-pastel-lilac hover:bg-pastel-lilac-deep',
  },
  ...(withOffer
    ? [
        {
          key: 'offer',
          href: '/contact',
          label: t.offer,
          detail: t.offerDetail,
          icon: Send,
          tone: 'bg-pastel-sand hover:bg-pastel-sand-deep',
          internal: true,
        },
      ]
    : []),
]
