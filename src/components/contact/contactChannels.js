import { Phone } from 'lucide-react'

import { InstagramIcon, ViberIcon, WhatsAppIcon } from '@/components/brand/SocialIcons'
import { siteConfig } from '@/lib/site-config'

/**
 * Cum se poate lua legătura cu studioul: un apel, apoi mesaj pe Instagram,
 * WhatsApp sau Viber. Aceeași listă în fereastra de la intrare, în butonul
 * flotant și pe pagina de contact. Textele vin din dicționar (`t.channels`).
 *
 * `ig.me/m/<user>` deschide direct conversația, nu profilul.
 */
const instagramHandle = siteConfig.socials.instagram.replace(/\/+$/, '').split('/').pop()

export const contactChannels = (t) => [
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
]
