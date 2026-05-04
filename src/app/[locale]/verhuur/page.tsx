import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import HeroSimple from '@/components/sections/HeroSimple'
import MachineShowcase from '@/components/sections/MachineShowcase'
import PricingTable from '@/components/sections/PricingTable'
import HowItWorks from '@/components/sections/HowItWorks'
import VideoReel from '@/components/sections/VideoReel'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import StructuredData from '@/components/seo/StructuredData'
import CitationBlock from '@/components/seo/CitationBlock'
import { serviceSchema, breadcrumbSchema } from '@/lib/schema'
import { getMachines, getVerhuurPricing, getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.verhuur' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `https://thearticase.nl/${locale}/verhuur`,
      languages: {
        nl: 'https://thearticase.nl/nl/verhuur',
        en: 'https://thearticase.nl/en/verhuur',
        'x-default': 'https://thearticase.nl/nl/verhuur',
      },
    },
  }
}

export default async function VerhuurPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const machines = getMachines(locale)
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqsByCategory(locale, 'verhuur')

  const copy = isEn
    ? {
        title: 'Phone Case Printer',
        highlight: 'Rental',
        description: 'Two models for every type of event. Includes operator, materials and setup.',
        breadcrumbLabel: 'Rental',
        pricingSubtitle: 'All prices are excluding VAT. Operator, materials and transport included.',
        videoTitle: 'The Machines',
        videoHighlight: 'in Action',
        videoSubtitle: 'See how our phone case printers work at events.',
        video1: 'Guests at the printer',
        video2: 'A custom case being printed',
        video3: 'Checking the result',
        citationQ: 'What does it cost to rent a phone case printer?',
        citationA:
          'Renting a phone case printer from TheArtiCase starts at €395 per half day. The price includes an operator, all materials, cases and setup. We come on site anywhere in the Netherlands. Contact us for a custom quote.',
        faqTitle: 'Rental Questions',
        ctaTitle: 'Check availability',
        ctaDesc: 'Get in touch and we will confirm your date within 24 hours.',
        serviceName: 'Phone Case Printer Rental',
        serviceDesc: 'Rent a phone case printer for your event. Operator and materials included.',
      }
    : {
        title: 'Telefoonhoesje Printer',
        highlight: 'Huren',
        description: 'Twee modellen, voor elk type evenement. Inclusief operator, materialen en op- en afbouw.',
        breadcrumbLabel: 'Verhuur',
        pricingSubtitle: 'Alle prijzen zijn exclusief BTW. Inclusief operator, materialen en transport.',
        videoTitle: 'De Machines',
        videoHighlight: 'in Actie',
        videoSubtitle: 'Bekijk hoe onze telefoonhoesje printers werken op evenementen.',
        video1: 'Gasten bij de printer',
        video2: 'Custom hoesje wordt geprint',
        video3: 'Het resultaat bekijken',
        citationQ: 'Wat kost het huren van een telefoonhoesje printer?',
        citationA:
          'Een telefoonhoesje printer huren bij TheArtiCase begint vanaf €395 per dagdeel. De prijs is inclusief een operator, alle materialen, hoesjes en op- en afbouw. We komen op locatie door heel Nederland. Neem contact op voor een offerte op maat.',
        faqTitle: 'Vragen over Verhuur',
        ctaTitle: 'Beschikbaarheid Checken?',
        ctaDesc: 'Neem contact op en we laten binnen 24 uur weten of je datum beschikbaar is.',
        serviceName: 'Telefoonhoesje Printer Verhuur',
        serviceDesc: 'Huur een telefoonhoesje printer voor je evenement. Inclusief operator en materialen.',
      }

  return (
    <>
      <StructuredData data={[
        serviceSchema(copy.serviceName, copy.serviceDesc, '295'),
        breadcrumbSchema([{ name: copy.breadcrumbLabel, url: '/verhuur' }]),
      ]} />
      <HeroSimple
        title={copy.title}
        highlight={copy.highlight}
        description={copy.description}
        breadcrumbs={[{ label: copy.breadcrumbLabel }]}
        backgroundImage="/images/klanten/fotos/3.jpg"
      />
      <MachineShowcase machine={machines[0]} showSpecs={false} />
      <MachineShowcase machine={machines[1]} reversed showSpecs={false} />
      <PricingTable tiers={verhuurPricing} subtitle={copy.pricingSubtitle} />
      <HowItWorks />
      <VideoReel
        title={copy.videoTitle}
        highlight={copy.videoHighlight}
        subtitle={copy.videoSubtitle}
        videos={[
          { src: '/images/klanten/fotos/20.mp4', title: copy.video1 },
          { src: '/images/klanten/fotos/21.mp4', title: copy.video2 },
          { src: '/images/klanten/fotos/22.mp4', title: copy.video3 },
        ]}
      />
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
      <FAQ faqs={faqs} title={copy.faqTitle} />
      <CTASection title={copy.ctaTitle} description={copy.ctaDesc} />
    </>
  )
}
