import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import MachineShowcase from '@/components/sections/MachineShowcase'
import Gallery from '@/components/sections/Gallery'
import PricingTable from '@/components/sections/PricingTable'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getMachine, getVerhuurPricing, getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const machine = getMachine(locale, 'model-p')!
  const isEn = locale === 'en'
  return {
    title: isEn ? 'ArtiCase Go | Phone Case Printer' : 'ArtiCase Go | Telefoonhoesje Printer',
    description: machine.description,
    alternates: {
      canonical: `https://thearticase.nl/${locale}/machines/model-p`,
      languages: {
        nl: 'https://thearticase.nl/nl/machines/model-p',
        en: 'https://thearticase.nl/en/machines/model-p',
        'x-default': 'https://thearticase.nl/nl/machines/model-p',
      },
    },
  }
}

export default async function ModelPPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const machine = getMachine(locale, 'model-p')!
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqsByCategory(locale, 'machines')

  const copy = isEn
    ? {
        rental: 'Rental',
        galleryTitle: 'The ArtiCase Go in Action',
        faqTitle: 'Machine Questions',
        citationQ: 'What are the specifications of the ArtiCase Go?',
        citationA:
          'The ArtiCase Go is 85 x 92 x 201 cm, weighs 250 kg and has a capacity of 315 cases. The machine prints with the same CMYK+ UV-LED technology as the Pro on TPU, silicone and polycarbonate cases. Throughput reaches up to 25 cases per hour.',
      }
    : {
        rental: 'Verhuur',
        galleryTitle: 'De ArtiCase Go in Actie',
        faqTitle: 'Vragen over de Machines',
        citationQ: 'Wat zijn de specificaties van de ArtiCase Go?',
        citationA:
          'De ArtiCase Go is 85 x 92 x 201 cm, weegt 250 kg en heeft een capaciteit van 315 hoesjes. De machine print met dezelfde CMYK+ UV-LED technologie als de Pro op TPU, silicone en polycarbonaat hoesjes. De doorvoer is tot 25 hoesjes per uur.',
      }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: copy.rental, url: '/verhuur' },
        { name: 'ArtiCase Go', url: '/machines/model-p' },
      ])} />
      <HeroSplit
        title={machine.name}
        highlight={machine.tagline}
        description={machine.description}
        breadcrumbs={[
          { label: copy.rental, href: `/${locale}/verhuur` },
          { label: 'ArtiCase Go' },
        ]}
        imageSrc={machine.image}
        imageAlt={machine.name}
      />
      <MachineShowcase machine={machine} reversed />
      <Gallery title={copy.galleryTitle} />
      <PricingTable tiers={verhuurPricing} />
      <FAQ faqs={faqs} title={copy.faqTitle} />
      <CTASection />
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
    </>
  )
}
