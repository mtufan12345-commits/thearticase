import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import HeroVideo from '@/components/sections/HeroVideo'
import USPGrid from '@/components/sections/USPGrid'
import ServicesOverview from '@/components/sections/ServicesOverview'
import HowItWorks from '@/components/sections/HowItWorks'
import CaseTypes from '@/components/sections/CaseTypes'
import StatsCounter from '@/components/sections/StatsCounter'
import VideoShowcase from '@/components/sections/VideoShowcase'
import MachineShowcase from '@/components/sections/MachineShowcase'
import TechShowcase from '@/components/sections/TechShowcase'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import BlogPreview from '@/components/sections/BlogPreview'
import StructuredData from '@/components/seo/StructuredData'
import CitationBlock from '@/components/seo/CitationBlock'
import { localBusinessSchema, howToSchema, speakableSchema } from '@/lib/schema'
import { getMachines, getTopFaqs } from '@/lib/i18n-data'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.home' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `https://thearticase.nl/${locale}`,
      languages: {
        nl: 'https://thearticase.nl/nl',
        en: 'https://thearticase.nl/en',
        'x-default': 'https://thearticase.nl/nl',
      },
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const machines = getMachines(locale)
  const topFaqs = getTopFaqs(locale, 5)

  const isEn = locale === 'en'
  const howTo = isEn
    ? howToSchema(
        'How does printing a custom phone case work?',
        'Your personalised phone case in 4 steps',
        [
          { name: 'Pick your phone', text: 'Select your phone model from more than 200 options.' },
          { name: 'Design your case', text: 'Upload your own photo, take a selfie or choose a template.' },
          { name: 'We print it', text: 'The machine prints your design directly onto the case with UV ink.' },
          { name: 'Take it home', text: 'Your case is ready within 2.5 minutes. Scratch resistant and colour fast.' },
        ]
      )
    : howToSchema(
        'Hoe werkt een custom telefoonhoesje printen?',
        'In 4 stappen naar je eigen gepersonaliseerde telefoonhoesje',
        [
          { name: 'Kies je telefoon', text: 'Selecteer je telefoonmodel uit meer dan 200 opties.' },
          { name: 'Ontwerp je hoesje', text: 'Upload een eigen foto, maak een selfie, of kies een template.' },
          { name: 'Wij printen', text: 'De machine print je design met UV-inkt direct op het hoesje.' },
          { name: 'Meenemen', text: 'Binnen 2,5 minuten is je hoesje klaar. Krasbestendig en kleurvast.' },
        ]
      )

  const faqTitle = isEn ? 'Frequently Asked Questions' : 'Veelgestelde Vragen'
  const citation = isEn
    ? {
        q: 'What is a phone case printer?',
        a: 'A phone case printer is a machine that prints photos, logos or designs directly onto a phone case using UV ink. The whole process takes about 2.5 minutes. Cases are available in TPU, silicone and hardcase (PC). TheArtiCase rents out these printers for events across the Netherlands, including operator and materials. From €395 per half day.',
      }
    : {
        q: 'Wat is een telefoonhoesje printer?',
        a: "Een telefoonhoesje printer is een machine die foto's, logo's of designs direct op een telefoonhoesje print met UV-inkt. Het hele proces duurt circa 2,5 minuten. De hoesjes zijn beschikbaar in TPU, silicone en hardcase (PC). TheArtiCase verhuurt deze printers voor evenementen door heel Nederland, inclusief operator en materialen. Vanaf €395 per dagdeel.",
      }

  return (
    <>
      <StructuredData data={[localBusinessSchema(), howTo, speakableSchema(['h1', '.citation-block'])]} />
      <HeroVideo />
      <USPGrid />
      <ServicesOverview />
      <HowItWorks />
      <CaseTypes />
      <StatsCounter />
      <VideoShowcase />
      <MachineShowcase machine={machines[0]} />
      <MachineShowcase machine={machines[1]} reversed />
      <TechShowcase />
      <Testimonials limit={4} />
      <FAQ faqs={topFaqs} title={faqTitle} />
      <CitationBlock question={citation.q} answer={citation.a} />
      <BlogPreview />
      <CTASection />
    </>
  )
}
