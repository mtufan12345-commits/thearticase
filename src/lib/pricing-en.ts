import { PricingTier } from './types'

export const verhuurPricing: PricingTier[] = [
  {
    name: 'Basic',
    price: 395,
    unit: 'from',
    features: [
      'ArtiCase Go or Pro',
      'Cases included',
      'Operator included',
      'Standard templates',
      'Setup and teardown',
      'Half day (4 hours)',
    ],
    cta: 'Request quote',
  },
  {
    name: 'Standard',
    price: null,
    unit: 'custom',
    features: [
      'ArtiCase Pro',
      'More cases included',
      'Operator included',
      'Custom templates + your own designs',
      'Setup and teardown',
      'Full day (8 hours)',
      'Branded interface',
    ],
    popular: true,
    cta: 'Request quote',
  },
  {
    name: 'Premium',
    price: null,
    unit: 'custom',
    features: [
      'ArtiCase Pro',
      'Unlimited cases',
      'Operator included',
      'Fully custom branding',
      'Setup and teardown',
      'Full day (10 hours)',
      'Branded interface',
      'Social media wall',
      'Data & analytics report',
    ],
    cta: 'Request quote',
  },
]

export const webshopPricing = {
  standard: { price: 14.99, label: 'Softcase' },
  premium: { price: 19.95, label: 'Magnetic case' },
  extras: { threeDPrint: { price: 2.95, label: '3D Print (optional)' } },
  shipping: { price: 4.95, freeAbove: 25, label: 'Shipping' },
}
