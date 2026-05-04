import { SITE_CONFIG } from './constants'

export { SITE_CONFIG }

export const SITE_CONFIG_EN = {
  ...SITE_CONFIG,
  tagline: 'Custom Phone Cases — Printed in Seconds',
  description:
    'TheArtiCase prints custom phone cases on location. Rent a printer for your event or order online. Ready instantly, anywhere in the Netherlands.',
  whatsapp:
    'https://wa.me/31658856578?text=Hi!%20I%20have%20a%20question%20about%20TheArtiCase.',
} as const

export const NAV_LINKS_EN = [
  { label: 'Home', href: '/' },
  {
    label: 'Rental',
    href: '/verhuur',
    children: [
      { label: 'ArtiCase Pro', href: '/machines/model-v' },
      { label: 'ArtiCase Go', href: '/machines/model-p' },
    ],
  },
  {
    label: 'Events',
    href: '/evenementen',
    children: [
      { label: 'Wedding', href: '/evenementen/bruiloft' },
      { label: 'Corporate event', href: '/evenementen/bedrijfsfeest' },
      { label: 'Festival', href: '/evenementen/festival' },
      { label: 'Trade show', href: '/evenementen/beurs' },
    ],
  },
  {
    label: 'Business',
    href: '/zakelijk',
    children: [{ label: 'Become a Partner', href: '/partner' }],
  },
  { label: 'Webshop', href: '/webshop' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const
