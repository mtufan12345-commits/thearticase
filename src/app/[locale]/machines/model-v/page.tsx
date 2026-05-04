import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import MachineShowcase from '@/components/sections/MachineShowcase'
import Gallery from '@/components/sections/Gallery'
import EventTypes from '@/components/sections/EventTypes'
import PricingTable from '@/components/sections/PricingTable'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getMachine, getVerhuurPricing, getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const machine = getMachine(locale, 'model-v')!
  const isEn = locale === 'en'
  return {
    title: isEn ? 'ArtiCase Pro | Phone Case Printer' : 'ArtiCase Pro | Telefoonhoesje Printer',
    description: machine.description,
    alternates: {
      canonical: `https://thearticase.nl/${locale}/machines/model-v`,
      languages: {
        nl: 'https://thearticase.nl/nl/machines/model-v',
        en: 'https://thearticase.nl/en/machines/model-v',
        'x-default': 'https://thearticase.nl/nl/machines/model-v',
      },
    },
  }
}

export default async function ModelVPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const machine = getMachine(locale, 'model-v')!
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqsByCategory(locale, 'machines')

  const copy = isEn
    ? {
        rental: 'Rental',
        galleryTitle: 'The ArtiCase Pro in Action',
        faqTitle: 'Machine Questions',
        citationQ: 'What are the specifications of the ArtiCase Pro?',
        citationA:
          'The ArtiCase Pro is 130 x 243 x 88 cm, weighs 330 kg and has a capacity of 588 cases. The machine prints with CMYK+ UV-LED technology on TPU, silicone and polycarbonate cases. Throughput reaches up to 40 cases per hour. Payment is by credit card and contactless.',
      }
    : {
        rental: 'Verhuur',
        galleryTitle: 'De ArtiCase Pro in Actie',
        faqTitle: 'Vragen over de Machines',
        citationQ: 'Wat zijn de specificaties van de ArtiCase Pro?',
        citationA:
          'De ArtiCase Pro is 130 x 243 x 88 cm, weegt 330 kg en heeft een capaciteit van 588 hoesjes. De machine print met CMYK+ UV-LED technologie op TPU, silicone en polycarbonaat hoesjes. De doorvoer is tot 40 hoesjes per uur. Betaling gaat via creditcard en contactloos.',
      }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: copy.rental, url: '/verhuur' },
        { name: 'ArtiCase Pro', url: '/machines/model-v' },
      ])} />
      <HeroSplit
        title={machine.name}
        highlight={machine.tagline}
        description={machine.description}
        breadcrumbs={[
          { label: copy.rental, href: `/${locale}/verhuur` },
          { label: 'ArtiCase Pro' },
        ]}
        imageSrc={machine.image}
        imageAlt={machine.name}
      />
      <MachineShowcase machine={machine} />
      <Gallery title={copy.galleryTitle} />
      <EventTypes />
      <PricingTable tiers={verhuurPricing} />
      <FAQ faqs={faqs} title={copy.faqTitle} />
      <CTASection />
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
    </>
  )
}
