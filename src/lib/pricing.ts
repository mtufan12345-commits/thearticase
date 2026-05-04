import { PricingTier } from './types'

export const verhuurPricing: PricingTier[] = [
  {
    name: 'Basis',
    price: 395,
    unit: 'vanaf',
    features: [
      'ArtiCase Go of Pro',
      'Hoesjes inbegrepen',
      'Operator inbegrepen',
      'Standaard templates',
      'Op- en afbouw',
      'Halve dag (4 uur)',
    ],
    cta: 'Offerte Aanvragen',
  },
  {
    name: 'Standaard',
    price: null,
    unit: 'op maat',
    features: [
      'ArtiCase Pro',
      'Meer hoesjes inbegrepen',
      'Operator inbegrepen',
      'Custom templates + eigen designs',
      'Op- en afbouw',
      'Hele dag (8 uur)',
      'Branded interface',
    ],
    popular: true,
    cta: 'Offerte Aanvragen',
  },
  {
    name: 'Premium',
    price: null,
    unit: 'op maat',
    features: [
      'ArtiCase Pro',
      'Onbeperkt hoesjes',
      'Operator inbegrepen',
      'Volledig custom branding',
      'Op- en afbouw',
      'Hele dag (10 uur)',
      'Branded interface',
      'Social media wall',
      'Data & analytics rapport',
    ],
    cta: 'Offerte Aanvragen',
  },
]

export const webshopPricing = {
  standard: { price: 14.99, label: 'Softcase Hoesje' },
  premium: { price: 19.95, label: 'Magnetisch Hoesje' },
  extras: { threeDPrint: { price: 2.95, label: '3D Print (optioneel)' } },
  shipping: { price: 4.95, freeAbove: 25, label: 'Verzendkosten' },
}
