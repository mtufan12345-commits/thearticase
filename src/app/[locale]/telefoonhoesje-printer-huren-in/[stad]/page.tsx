import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import HeroSimple from '@/components/sections/HeroSimple'
import HowItWorks from '@/components/sections/HowItWorks'
import PricingTable from '@/components/sections/PricingTable'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import CitationBlock from '@/components/seo/CitationBlock'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import { CheckIcon, MapPinIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { getSteden, getStad, getVerhuurPricing, getTopFaqs } from '@/lib/i18n-data'

export function generateStaticParams() {
  return getSteden('nl').map((stad) => ({ stad: stad.slug }))
}

type Props = { params: Promise<{ stad: string; locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stad: slug, locale } = await params
  const stad = getStad(locale, slug)
  if (!stad) return {}
  const isEn = locale === 'en'

  return {
    title: isEn
      ? `Rent a Phone Case Printer in ${stad.naam} | TheArtiCase`
      : `Telefoonhoesje Printer Huren in ${stad.naam} | TheArtiCase`,
    description: isEn
      ? `Renting a phone case printer in ${stad.naam}? TheArtiCase comes to your location with printer, operator and materials. From €395. Across ${stad.regio}.`
      : `Telefoonhoesje printer huren in ${stad.naam}? TheArtiCase komt op locatie met printer, operator en materialen. Vanaf €395. Door heel ${stad.regio}.`,
    alternates: { canonical: `https://thearticase.nl/telefoonhoesje-printer-huren-in/${stad.slug}` },
  }
}

export default async function StadPage({ params }: Props) {
  const { stad: slug, locale } = await params
  const stad = getStad(locale, slug)
  if (!stad) notFound()
  const isEn = locale === 'en'
  const verhuurPricing = getVerhuurPricing(locale)

  const allSteden = getSteden(locale)
  const otherSteden = allSteden.filter(s => s.slug !== stad.slug).slice(0, 4)

  const c = isEn ? {
    crumbRental: 'Rental',
    heroTitle: 'Rent a Phone Case Printer in',
    inCity: 'TheArtiCase in',
    includedA: "What's",
    includedB: 'Included?',
    included: [
      'Phone case printer of your choice',
      'Professional operator',
      'All materials (cases + ink)',
      'Setup and breakdown on location',
      `Transport to ${stad.naam}`,
      '150+ phone models',
      'Optional: branding with your logo',
      'Quote within 24 hours',
    ],
    knownLocA: 'Well-Known Locations in',
    knownLocIntro: `We come to any location in ${stad.naam} and the surrounding area. A few spots where we are regulars:`,
    pricingTitle: `Pricing for a Phone Case Printer in ${stad.naam}`,
    pricingSub: 'All prices excluding VAT. Including operator, materials and transport.',
    citationQ: `Can I rent a phone case printer in ${stad.naam}?`,
    citationA: `Yes. TheArtiCase rents out phone case printers in ${stad.naam} and the surrounding area. We come on location with the machine, an operator and all materials. Prices start from €395 per half day. Get in touch for availability.`,
    faqTitle: `Questions About Renting in ${stad.naam}`,
    otherTitle: 'Also Available in Other Cities',
    otherLinkPrefix: 'Rent a Phone Case Printer in',
    ctaDesc: `Get in touch and we will let you know if your date is available in ${stad.naam}.`,
  } : {
    crumbRental: 'Verhuur',
    heroTitle: 'Telefoonhoesje Printer Huren in',
    inCity: 'TheArtiCase in',
    includedA: 'Wat is',
    includedB: 'Inbegrepen?',
    included: [
      'Telefoonhoesje printer naar keuze',
      'Professionele operator',
      'Alle materialen (hoesjes + inkt)',
      'Op- en afbouw op locatie',
      `Transport naar ${stad.naam}`,
      '150+ telefoonmodellen',
      'Optioneel: branding met jullie logo',
      'Offerte binnen 24 uur',
    ],
    knownLocA: 'Bekende Locaties in',
    knownLocIntro: `We komen naar elke locatie in ${stad.naam} en omgeving. Enkele locaties waar we vaker staan:`,
    pricingTitle: `Prijzen Telefoonhoesje Printer in ${stad.naam}`,
    pricingSub: 'Alle prijzen exclusief BTW. Inclusief operator, materialen en transport.',
    citationQ: `Kan ik een telefoonhoesje printer huren in ${stad.naam}?`,
    citationA: `Ja. TheArtiCase verhuurt telefoonhoesje printers in ${stad.naam} en omgeving. We komen op locatie met de machine, een operator en alle materialen. Prijzen beginnen vanaf €395 per dagdeel. Neem contact op voor beschikbaarheid.`,
    faqTitle: `Vragen over Huren in ${stad.naam}`,
    otherTitle: 'Ook Beschikbaar in Andere Steden',
    otherLinkPrefix: 'Telefoonhoesje Printer Huren in',
    ctaDesc: `Neem contact op en we laten weten of je datum beschikbaar is in ${stad.naam}.`,
  }

  return (
    <>
      <StructuredData data={[
        breadcrumbSchema([
          { name: c.crumbRental, url: '/verhuur' },
          { name: stad.naam, url: `/telefoonhoesje-printer-huren-in/${stad.slug}` },
        ]),
        serviceSchema(
          isEn ? `Rent a Phone Case Printer ${stad.naam}` : `Telefoonhoesje Printer Huren ${stad.naam}`,
          isEn ? `Rent a phone case printer in ${stad.naam}. Including operator and materials.` : `Telefoonhoesje printer huren in ${stad.naam}. Inclusief operator en materialen.`,
          '295',
        ),
      ]} />
      <HeroSimple
        title={c.heroTitle}
        highlight={stad.naam}
        description={stad.intro}
        breadcrumbs={[
          { label: c.crumbRental, href: '/verhuur' },
          { label: stad.naam },
        ]}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.inCity} <GradientText>{stad.naam}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{stad.body}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.includedA} <GradientText>{c.includedB}</GradientText>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.included.map((item, i) => (
                <Card key={i} className="p-4 flex items-center gap-3">
                  <CheckIcon size={18} className="text-brand-pink-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.knownLocA} <GradientText>{stad.naam}</GradientText>
            </h2>
            <p className="text-gray-600 mb-6">{c.knownLocIntro}</p>
            <div className="flex flex-wrap gap-3">
              {stad.evenementen.split(', ').map((locatie, i) => (
                <span key={i} className="inline-flex items-center gap-2 bg-brand-purple-50 text-brand-purple-700 rounded-full px-4 py-2 text-sm font-medium">
                  <MapPinIcon size={14} />
                  {locatie}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <HowItWorks />
      <PricingTable tiers={verhuurPricing} title={c.pricingTitle} subtitle={c.pricingSub} />

      <CitationBlock question={c.citationQ} answer={c.citationA} />

      <Testimonials limit={3} />
      <FAQ faqs={getTopFaqs(locale, 5)} title={c.faqTitle} />

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">{c.otherTitle}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {otherSteden.map((s) => (
                <a
                  key={s.slug}
                  href={`/telefoonhoesje-printer-huren-in/${s.slug}`}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 hover:border-brand-pink-200 hover:shadow-md transition-all"
                >
                  <MapPinIcon size={18} className="text-brand-pink-500" />
                  <span className="text-gray-900 font-medium">{c.otherLinkPrefix} {s.naam}</span>
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection title={stad.cta} description={c.ctaDesc} />
    </>
  )
}
