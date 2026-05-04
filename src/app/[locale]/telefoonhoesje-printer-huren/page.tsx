import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import HowItWorks from '@/components/sections/HowItWorks'
import MachineShowcase from '@/components/sections/MachineShowcase'
import PricingTable from '@/components/sections/PricingTable'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import ComparisonTable from '@/components/sections/ComparisonTable'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import Card from '@/components/ui/Card'
import { CheckIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { getMachines, getVerhuurPricing, getFaqs } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Rent a Phone Case Printer | From €395' : 'Telefoonhoesje Printer Huren | Vanaf €395',
    description: isEn
      ? 'Renting a phone case printer? TheArtiCase rents out printers including an operator. Print cases directly on location. From €395.'
      : 'Telefoonhoesje printer huren? TheArtiCase verhuurt printers inclusief operator. Direct hoesjes printen op locatie. Vanaf €395.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/telefoonhoesje-printer-huren`,
      languages: {
        nl: 'https://thearticase.nl/nl/telefoonhoesje-printer-huren',
        en: 'https://thearticase.nl/en/telefoonhoesje-printer-huren',
        'x-default': 'https://thearticase.nl/nl/telefoonhoesje-printer-huren',
      },
    },
  }
}

export default async function TelefoonhoesjeprinterHurenPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const machines = getMachines(locale)
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqs(locale)

  const c = isEn ? {
    breadcrumb: 'Rent a Phone Case Printer',
    title: 'Rent a Phone Case',
    highlight: 'Printer',
    description: 'Rent a professional phone case printer for your event. Custom cases within 2.5 minutes, including operator and all materials. Available across the Netherlands.',
    imgAlt: 'Friends taking a selfie for their custom phone case',
    h1a: 'Why Rent a Phone Case',
    h1b: 'Printer?',
    p1: 'Renting a phone case printer is the go-to trend for events in the Netherlands. Unlike a traditional photo booth, your guests get a <strong>practical gift</strong> they use every day. Each case is printed on the spot with a photo, design or company logo — ready in about 2.5 minutes in TPU, silicone or hardcase.',
    p2: 'At TheArtiCase you can choose between two types of phone case printers: the ArtiCase Pro for events with 100+ guests, and the ArtiCase Go for smaller events and flexible use. Both machines deliver the same high print quality with CMYK+ UV-LED technology.',
    p3: 'Whether you are hosting a <strong>wedding</strong>, <strong>corporate event</strong>, <strong>festival</strong> or <strong>trade show</strong> — a phone case printer is always a hit. Guests pick their phone model, upload a photo or choose a template, and within a minute they are holding a unique, personalised phone case.',
    includedTitle: "What's Included When You",
    includedHighlight: 'Rent?',
    included: [
      'Phone case printer of your choice',
      'Professional operator',
      'All materials (cases + ink)',
      'Setup and breakdown on location',
      'Transport across the Netherlands',
      '150+ phone models supported',
      '80+ design templates',
      'Optional branding with company logo',
    ],
    eventsTitle: 'For Which Events Can You Rent a Phone Case',
    eventsHighlight: 'Printer?',
    eventsIntro: 'Our phone case printers are suitable for almost any type of event. The most popular uses are:',
    eventsList: [
      { s: 'Weddings:', t: 'Guests make a case with a wedding photo as a unique keepsake' },
      { s: 'Corporate events:', t: 'Branded cases with company logo for team building and staff days' },
      { s: 'Festivals:', t: 'High throughput, festival-proof setup, branded with festival artwork' },
      { s: 'Trade shows and expos:', t: 'Pull visitors to your booth and generate leads' },
      { s: 'Birthdays:', t: 'A unique gift for every guest' },
      { s: 'Product launches:', t: 'Branded cases as a premium giveaway' },
    ],
    eventsOutro: 'We come to you across the Netherlands. Renting a phone case printer starts at €395 for a half day. Get in touch for a no-obligation quote.',
    pricingTitle: 'What Does It Cost to Rent a Phone Case Printer?',
    pricingSubtitle: 'Transparent pricing, no hidden fees',
    faqTitle: 'Frequently Asked Questions About Renting a Phone Case Printer',
    ctaTitle: 'Rent a Phone Case Printer?',
    ctaDesc: 'Request a no-obligation quote today. We respond within 24 hours.',
    citationQ: 'What does it cost to rent a phone case printer?',
    citationA: 'TheArtiCase rents out phone case printers from €395 per half day. The price includes the machine, operator, cases, ink, transport and setup. The ArtiCase Pro (588 case capacity) and ArtiCase Go (315 cases) are available for rental across the Netherlands.',
  } : {
    breadcrumb: 'Telefoonhoesje Printer Huren',
    title: 'Telefoonhoesje Printer',
    highlight: 'Huren',
    description: 'Huur een professionele telefoonhoesje printer voor je evenement. Custom hoesjes binnen 2,5 minuten, inclusief operator en alle materialen. Door heel Nederland beschikbaar.',
    imgAlt: 'Vrienden maken een selfie voor hun custom telefoonhoesje',
    h1a: 'Waarom een Telefoonhoesje Printer',
    h1b: 'Huren?',
    p1: 'Een telefoonhoesje printer huren is dé trend voor evenementen in Nederland. In tegenstelling tot een traditionele fotobooth, krijgen je gasten een <strong>praktisch cadeau</strong> dat ze dagelijks gebruiken. Elk hoesje wordt ter plekke bedrukt met een eigen foto, design of bedrijfslogo — klaar binnen circa 2,5 minuten in TPU, silicone of hardcase.',
    p2: 'Bij TheArtiCase kun je kiezen uit twee types telefoonhoesje printers: de ArtiCase Pro voor evenementen met 100+ gasten, en de ArtiCase Go voor kleinere feesten en flexibele inzet. Beide machines leveren dezelfde hoge printkwaliteit met CMYK+ UV-LED technologie.',
    p3: 'Of je nu een <strong>bruiloft</strong>, <strong>bedrijfsfeest</strong>, <strong>festival</strong> of <strong>beurs</strong> organiseert — een telefoonhoesje printer is altijd een succes. Gasten kiezen hun telefoonmodel, uploaden een foto of kiezen een template, en binnen een minuut hebben ze een uniek, gepersonaliseerd telefoonhoesje in handen.',
    includedTitle: 'Wat is Inbegrepen bij het',
    includedHighlight: 'Huren?',
    included: [
      'Telefoonhoesje printer naar keuze',
      'Professionele operator',
      'Alle materialen (hoesjes + inkt)',
      'Op- en afbouw op locatie',
      'Transport door heel Nederland',
      '150+ telefoonmodellen ondersteund',
      '80+ design templates',
      'Optionele branding met bedrijfslogo',
    ],
    eventsTitle: 'Voor Welke Evenementen kun je een Telefoonhoesje Printer',
    eventsHighlight: 'Huren?',
    eventsIntro: 'Onze telefoonhoesje printers zijn geschikt voor vrijwel elk type evenement. De meest populaire toepassingen zijn:',
    eventsList: [
      { s: 'Bruiloften:', t: 'Gasten maken een hoesje met een trouwfoto als uniek aandenken' },
      { s: 'Bedrijfsfeesten:', t: 'Branded hoesjes met bedrijfslogo voor teambuilding en personeelsdagen' },
      { s: 'Festivals:', t: 'Hoge doorvoer, festival-proof setup, branded met festival artwork' },
      { s: "Beurzen en Expo\u2019s:", t: 'Trek bezoekers naar je stand en genereer leads' },
      { s: 'Verjaardagen:', t: 'Een uniek cadeau voor elke gast' },
      { s: 'Productlanceringen:', t: 'Branded hoesjes als premium give-away' },
    ],
    eventsOutro: 'We komen op locatie door heel Nederland. Een telefoonhoesje printer huren begint bij €395 voor een halve dag. Neem contact op voor een vrijblijvende offerte.',
    pricingTitle: 'Wat Kost een Telefoonhoesje Printer Huren?',
    pricingSubtitle: 'Transparante prijzen, geen verborgen kosten',
    faqTitle: 'Veelgestelde Vragen over Telefoonhoesje Printer Huren',
    ctaTitle: 'Telefoonhoesje Printer Huren?',
    ctaDesc: 'Vraag vandaag nog een vrijblijvende offerte aan. We reageren binnen 24 uur.',
    citationQ: 'Wat kost het om een telefoonhoesje printer te huren?',
    citationA: 'TheArtiCase verhuurt telefoonhoesje printers vanaf €395 per dagdeel. De prijs is inclusief machine, operator, hoesjes, inkt, transport en opbouw. De ArtiCase Pro (588 hoesjes capaciteit) en ArtiCase Go (315 hoesjes) zijn beschikbaar voor verhuur door heel Nederland.',
  }

  return (
    <>
      <StructuredData data={[
        breadcrumbSchema([{ name: c.breadcrumb, url: '/telefoonhoesje-printer-huren' }]),
        serviceSchema(c.breadcrumb, c.description, '295'),
      ]} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/lifestyle/friends-selfie.jpg"
        imageAlt={c.imgAlt}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.h1a} <GradientText>{c.h1b}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p dangerouslySetInnerHTML={{ __html: c.p1 }} />
              <p>{c.p2}</p>
              <p dangerouslySetInnerHTML={{ __html: c.p3 }} />
            </div>
          </FadeIn>
        </div>
      </section>

      <HowItWorks />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.includedTitle} <GradientText>{c.includedHighlight}</GradientText>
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

      <MachineShowcase machine={machines[0]} showSpecs={false} />
      <MachineShowcase machine={machines[1]} reversed showSpecs={false} />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.eventsTitle} <GradientText>{c.eventsHighlight}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{c.eventsIntro}</p>
              <ul>
                {c.eventsList.map((b, i) => (
                  <li key={i}><strong>{b.s}</strong> {b.t}</li>
                ))}
              </ul>
              <p>{c.eventsOutro}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <PricingTable tiers={verhuurPricing} title={c.pricingTitle} subtitle={c.pricingSubtitle} />
      <ComparisonTable />
      <Testimonials limit={4} />
      <FAQ faqs={faqs.slice(0, 8)} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
