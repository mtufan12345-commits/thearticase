import { Machine } from './types'

export const machines: Machine[] = [
  {
    id: 'model-v',
    name: 'ArtiCase Pro',
    slug: 'model-v',
    tagline: 'The fully automated print station',
    description:
      'Fully automated print station with touchscreen. Design and print a case in 2.5 minutes. 588-case capacity, perfect for events and permanent locations.',
    features: [
      'Large self-service touchscreen',
      'Up to 40 cases per hour',
      'Fully automated process',
      '588-case capacity',
      'CMYK+ colour print',
      'Branded interface available',
      'Social media share feature',
      'Built-in camera for selfies',
      'Credit card payment supported',
    ],
    specs: [
      { label: 'Dimensions', value: '130 x 243 x 88 cm' },
      { label: 'Weight', value: '330 kg' },
      { label: 'Capacity', value: '588 cases' },
      { label: 'Power', value: '450W' },
      { label: 'Voltage', value: '110-220V' },
      { label: 'Print technology', value: 'CMYK+ UV-LED' },
      { label: 'Material', value: 'TPU / Silicone / PC' },
    ],
    price: { from: 395, unit: 'per half day' },
    idealFor: [
      'Weddings (100+ guests)',
      'Corporate events',
      'Festivals',
      'Trade shows & expos',
      'Shopping malls & stations',
      'Product launches',
    ],
    image: '/images/klanten/fotos/3.jpg',
  },
  {
    id: 'model-p',
    name: 'ArtiCase Go',
    slug: 'model-p',
    tagline: 'Compact and ready for anywhere',
    description:
      'Compact model with the same print quality. 315-case capacity, smaller footprint. Ideal for smaller events, pop-ups and retail spaces.',
    features: [
      'More compact than the Pro',
      'Up to 25 cases per hour',
      '315-case capacity',
      'CMYK+ colour print',
      'Credit card payment supported',
      'Suited for retail and pop-ups',
      'Flexibly deployable',
      'Optional rental without operator',
    ],
    specs: [
      { label: 'Dimensions', value: '85 x 92 x 201 cm' },
      { label: 'Weight', value: '250 kg' },
      { label: 'Capacity', value: '315 cases' },
      { label: 'Power', value: '450W' },
      { label: 'Voltage', value: '110-220V' },
      { label: 'Print technology', value: 'CMYK+ UV-LED' },
      { label: 'Material', value: 'TPU / Silicone / PC' },
    ],
    price: { from: 395, unit: 'per half day' },
    idealFor: [
      'Smaller parties (up to 100 guests)',
      'Pop-up events',
      'Office parties',
      'Birthdays',
      "Children's parties",
    ],
    image: '/images/machines/kleine-machine.jpg',
  },
]

export function getMachineBySlug(slug: string): Machine | undefined {
  return machines.find((m) => m.slug === slug)
}
