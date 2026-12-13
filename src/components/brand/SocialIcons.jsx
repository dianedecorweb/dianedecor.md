/**
 * lucide-react dropped brand marks in v1, so the two social icons the studio
 * actually uses are drawn here. Same 24px grid and `currentColor` treatment as
 * every lucide icon on the site, so they sit correctly next to them.
 */

export function InstagramIcon({ className, size = 20 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookIcon({ className, size = 20 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function WhatsAppIcon({ className, size = 20 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 20.5l1.4-4.1A8.5 8.5 0 1 1 8.2 19.4z" />
      <path d="M9 8.5c0 3.4 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1.2-.5-2.3-1.6-2.8-2.8l.8-1-1-2z" />
    </svg>
  )
}

export function ViberIcon({ className, size = 20 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2.5c5.5 0 8.5 1.5 8.5 7.5s-3 7.5-8.5 7.5c-.7 0-1.4 0-2-.1L7 20.5v-3.4C4.4 16 3.5 14 3.5 10c0-6 3-7.5 8.5-7.5z" />
      <path d="M9.5 7.5c0 2.8 2.2 5 5 5l.8-1.2-1.6-.8-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-.8-1.6z" />
    </svg>
  )
}
