'use client'

import ChannelLink from '@/components/contact/ChannelLink'
import { contactChannels } from '@/components/contact/contactChannels'
import { useDictionary } from '@/i18n/client'
import { cn } from '@/lib/utils'

/** Sună / Instagram / WhatsApp / Viber, ca butoane mari, una sub alta sau pe rând. */
export default function ChannelButtons({ source, className }) {
  const { channels } = useDictionary()

  return (
    <ul className={cn('grid gap-3', className)}>
      {contactChannels(channels).map((channel) => {
        const Icon = channel.icon
        return (
          <li key={channel.key}>
            <ChannelLink
              channel={channel}
              source={source}
              className={`flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-medium text-ink transition-colors duration-200 ease-out ${channel.tone}`}
            >
              <Icon size={19} aria-hidden="true" className="shrink-0 text-ink-soft" />
              {channel.shortLabel ?? channel.label}
            </ChannelLink>
          </li>
        )
      })}
    </ul>
  )
}
