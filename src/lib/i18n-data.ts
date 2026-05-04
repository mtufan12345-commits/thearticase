// Locale-aware data loaders. Call these from server components / pages that
// need the right language dataset. Components deeper in the tree can keep
// reading the NL source directly when we have not yet refactored them — the
// loaders here are purely additive.

import * as nlMachines from './machines'
import * as enMachines from './machines-en'
import * as nlFaq from './faq'
import * as enFaq from './faq-en'
import * as nlEvents from './events'
import * as enEvents from './events-en'
import * as nlTestimonials from './testimonials'
import * as enTestimonials from './testimonials-en'
import * as nlPricing from './pricing'
import * as enPricing from './pricing-en'
import * as nlSteden from './steden'
import * as enSteden from './steden-en'
import { SITE_CONFIG, NAV_LINKS } from './constants'
import { NAV_LINKS_EN } from './constants-en'
import type { Machine, FAQ, EventType, Testimonial, PricingTier } from './types'
import type { StadData } from './steden'

type Locale = 'nl' | 'en' | string

export function getMachines(locale: Locale): Machine[] {
  return locale === 'en' ? enMachines.machines : nlMachines.machines
}

export function getMachine(locale: Locale, slug: string): Machine | undefined {
  return getMachines(locale).find((m) => m.slug === slug)
}

export function getFaqs(locale: Locale): FAQ[] {
  return locale === 'en' ? enFaq.faqs : nlFaq.faqs
}

export function getTopFaqs(locale: Locale, count: number = 5): FAQ[] {
  return getFaqs(locale).slice(0, count)
}

export function getFaqsByCategory(locale: Locale, category: string): FAQ[] {
  return getFaqs(locale).filter((f) => f.category === category)
}

export function getEventTypes(locale: Locale): EventType[] {
  return locale === 'en' ? enEvents.eventTypes : nlEvents.eventTypes
}

export function getEventType(locale: Locale, slug: string): EventType | undefined {
  return getEventTypes(locale).find((e) => e.slug === slug)
}

export function getTestimonials(locale: Locale): Testimonial[] {
  return locale === 'en'
    ? enTestimonials.testimonials
    : nlTestimonials.testimonials
}

export function getVerhuurPricing(locale: Locale): PricingTier[] {
  return locale === 'en' ? enPricing.verhuurPricing : nlPricing.verhuurPricing
}

export function getWebshopPricing(locale: Locale) {
  return locale === 'en' ? enPricing.webshopPricing : nlPricing.webshopPricing
}

export function getSteden(locale: Locale): StadData[] {
  return locale === 'en' ? enSteden.steden : nlSteden.steden
}

export function getStad(locale: Locale, slug: string): StadData | undefined {
  return getSteden(locale).find((s) => s.slug === slug)
}

export function getNavLinks(locale: Locale) {
  return locale === 'en' ? NAV_LINKS_EN : NAV_LINKS
}

export function getSiteTagline(locale: Locale): string {
  return locale === 'en'
    ? 'Custom Phone Cases — Printed in Seconds'
    : SITE_CONFIG.tagline
}

export function getSiteDescription(locale: Locale): string {
  return locale === 'en'
    ? 'TheArtiCase prints custom phone cases on location. Rent a printer for your event or order online. Ready instantly, anywhere in the Netherlands.'
    : SITE_CONFIG.description
}
