export const SITE_CONFIG = {
  name: 'TheArtiCase',
  tagline: 'Custom Telefoonhoesjes - Bedrukt in Seconden',
  description: 'TheArtiCase print custom telefoonhoesjes op locatie. Huur een printer voor je evenement of bestel online. Direct klaar, heel Nederland.',
  url: 'https://thearticase.nl',
  domain: 'thearticase.nl',
  email: 'info@thearticase.nl',
  phone: '+31 6 58856578',
  phoneDisplay: '06 5885 6578',
  whatsapp: 'https://wa.me/31658856578?text=Hoi!%20Ik%20heb%20een%20vraag%20over%20TheArtiCase.',
  kvk: '99443619',
  address: {
    street: 'Hoogeveenlaan 6',
    postalCode: '2545 TR',
    city: 'Den Haag',
    country: 'NL',
  },
  socials: {
    instagram: 'https://instagram.com/thearticase',
    tiktok: 'https://tiktok.com/@thearticase',
    facebook: 'https://facebook.com/thearticase',
    linkedin: 'https://linkedin.com/company/thearticase',
  },
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Verhuur', href: '/verhuur', children: [
    { label: 'ArtiCase Pro', href: '/machines/model-v' },
    { label: 'ArtiCase Go', href: '/machines/model-p' },
  ]},
  { label: 'Evenementen', href: '/evenementen', children: [
    { label: 'Bruiloft', href: '/evenementen/bruiloft' },
    { label: 'Bedrijfsfeest', href: '/evenementen/bedrijfsfeest' },
    { label: 'Festival', href: '/evenementen/festival' },
    { label: 'Beurs', href: '/evenementen/beurs' },
  ]},
  { label: 'Zakelijk', href: '/zakelijk', children: [
    { label: 'Partner Worden', href: '/partner' },
  ]},
  { label: 'Webshop', href: '/webshop' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const

export const COLORS = {
  purple900: '#1A0533',
  purple800: '#2D0A5E',
  purple600: '#6B21A8',
  purple400: '#A855F7',
  pink500: '#EC4899',
  pink400: '#F472B6',
  pink300: '#F9A8D4',
} as const
