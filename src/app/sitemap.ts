import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'
import { steden } from '@/lib/steden'

const LOCALES = ['nl', 'en'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url
  const now = new Date()

  const staticPages = [
    { url: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/verhuur', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/machines/model-v', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/machines/model-p', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/evenementen', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/evenementen/bruiloft', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/evenementen/bedrijfsfeest', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/evenementen/festival', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/evenementen/beurs', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/zakelijk', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/partner', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/brochure', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/webshop', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/over-ons', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/telefoonhoesje-printer-huren', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/telefoonhoesje-bedrukken-evenement', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/custom-telefoonhoesje', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/fotobooth-alternatief', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/branded-telefoonhoesjes', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/cadeau-idee-evenement', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/voorwaarden', priority: 0.3, changeFrequency: 'yearly' as const },
  ]

  const stedenPages = steden.map((stad) => ({
    url: `/telefoonhoesje-printer-huren-in/${stad.slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }))

  const all = [...staticPages, ...stedenPages]

  const entries: MetadataRoute.Sitemap = []
  for (const page of all) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${baseUrl}/${locale}${page.url}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: locale === 'nl' ? page.priority : page.priority * 0.9,
        alternates: {
          languages: {
            nl: `${baseUrl}/nl${page.url}`,
            en: `${baseUrl}/en${page.url}`,
          },
        },
      })
    }
  }
  return entries
}
