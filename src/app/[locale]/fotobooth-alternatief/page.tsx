import { Metadata } from 'next'
import HeroSplit from '@/components/sections/HeroSplit'
import ComparisonTable from '@/components/sections/ComparisonTable'
import Testimonials from '@/components/sections/Testimonials'
import PricingTable from '@/components/sections/PricingTable'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import StructuredData from '@/components/seo/StructuredData'
import CitationBlock from '@/components/seo/CitationBlock'
import { breadcrumbSchema } from '@/lib/schema'
import { getVerhuurPricing, getTopFaqs } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Photo Booth Alternative | Phone Case Printer' : 'Fotobooth Alternatief | Telefoonhoesje Printer',
    description: isEn
      ? 'Looking for a photo booth alternative? A phone case printer is more original, more practical and cheaper. Guests take home a unique gift. From €395.'
      : 'Op zoek naar een fotobooth alternatief? Een telefoonhoesje printer is origineler, praktischer en goedkoper. Gasten nemen een uniek cadeau mee. Vanaf €395.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/fotobooth-alternatief`,
      languages: {
        nl: 'https://thearticase.nl/nl/fotobooth-alternatief',
        en: 'https://thearticase.nl/en/fotobooth-alternatief',
        'x-default': 'https://thearticase.nl/nl/fotobooth-alternatief',
      },
    },
  }
}

export default async function FotoboothAlternatiefPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const verhuurPricing = getVerhuurPricing(locale)

  const c = isEn ? {
    breadcrumb: 'Photo Booth Alternative',
    title: 'The Best Photo Booth',
    highlight: 'Alternative',
    description: 'Why rent a photo booth when you can give your guests a custom phone case? More original, more practical and a gift they use every day.',
    imageAlt: 'Guests celebrating with custom phone cases',
    h1a: 'Why a Phone Case Printer Beats a',
    h1b: 'Photo Booth',
    p1: 'Photo booths are fun, but let us be honest: that photo strip ends up in a drawer or in the bin. A <strong>custom phone case</strong>, on the other hand, is something your guests <strong>use every day</strong>. It is a tangible, practical gift and a reminder of your event.',
    p2: 'Why a phone case printer works better than a photo booth:',
    bullets: [
      { s: 'Daily use:', t: 'A phone case is used every day, a photo strip is not' },
      { s: 'Fully personalisable:', t: 'Not just a photo, but also text, designs and logos' },
      { s: 'Compact:', t: 'Our ArtiCase Go has a smaller footprint than a photo booth' },
      { s: 'Unique in the Netherlands:', t: 'Your guests have never seen this before' },
      { s: 'More valuable:', t: 'A case feels like a real gift, not a gimmick' },
      { s: 'Social-media worthy:', t: 'Guests share their unique case online' },
    ],
    p3: 'Renting a photo booth costs on average €195 to €500 per day in the Netherlands. Renting a phone case printer starts at €395 — similar price but far more original and impactful.',
    pricingTitle: 'Phone Case Printer Pricing',
    pricingSubtitle: 'Comparable to a photo booth, but better',
    faqTitle: 'Frequently Asked Questions',
    citationQ: 'What is the difference between a photo booth and a phone case printer?',
    citationA: "A photo booth takes photos that get printed as a strip. Fun, but that strip usually ends up in a drawer. A phone case printer prints a photo directly onto a phone case — something guests hold every day. The cost is similar (from €395), but the result is more practical and more original.",
    ctaTitle: 'Prefer a case over a photo strip?',
    ctaDesc: 'Get in touch and we will tell you more about the options for your event.',
  } : {
    breadcrumb: 'Fotobooth Alternatief',
    title: 'Het Beste Fotobooth',
    highlight: 'Alternatief',
    description: 'Waarom zou je een fotobooth huren als je gasten een custom telefoonhoesje kunt geven? Origineler, praktischer en een cadeau dat ze dagelijks gebruiken.',
    imageAlt: 'Gasten vieren feest met custom telefoonhoesjes',
    h1a: 'Waarom een Telefoonhoesje Printer Beter is dan een',
    h1b: 'Fotobooth',
    p1: 'Fotobooths zijn leuk, maar laten we eerlijk zijn: die fotostrip belandt uiteindelijk in een la of wordt weggegooid. Een <strong>custom telefoonhoesje</strong> daarentegen is iets dat je gasten <strong>elke dag gebruiken</strong>. Het is een tastbaar, praktisch cadeau dat een herinnering aan jouw evenement is.',
    p2: 'Waarom een telefoonhoesje printer beter werkt dan een fotobooth:',
    bullets: [
      { s: 'Dagelijks gebruik:', t: 'Een telefoonhoesje wordt elke dag gebruikt, een fotostrip niet' },
      { s: 'Volledig personaliseerbaar:', t: "Niet alleen een foto, maar ook tekst, designs en logo\u2019s" },
      { s: 'Compacter:', t: 'Onze ArtiCase Go heeft een kleiner profiel dan een fotobooth' },
      { s: 'Uniek in Nederland:', t: 'Jouw gasten hebben dit nog nooit gezien' },
      { s: 'Waardevoller:', t: 'Een hoesje voelt als een echt cadeau, niet als een gimmick' },
      { s: 'Social media-waardig:', t: 'Gasten delen hun unieke hoesje online' },
    ],
    p3: 'Fotobooth huren kost gemiddeld €195 tot €500 per dag in Nederland. Een telefoonhoesje printer huren begint bij €395 — vergelijkbaar in prijs maar vele malen origineler en impactvoller.',
    pricingTitle: 'Prijzen Telefoonhoesje Printer',
    pricingSubtitle: 'Vergelijkbaar met een fotobooth, maar dan beter',
    faqTitle: 'Veelgestelde Vragen',
    citationQ: 'Wat is het verschil tussen een fotobooth en een telefoonhoesje printer?',
    citationA: "Een fotobooth maakt foto's die als strip worden geprint. Leuk, maar die strip belandt meestal in een la. Een telefoonhoesje printer print een foto direct op een telefoonhoesje — iets dat gasten elke dag in hun hand hebben. Het kost vergelijkbaar (vanaf €395), maar het resultaat is praktischer en origineler.",
    ctaTitle: 'Liever een hoesje dan een fotostrip?',
    ctaDesc: 'Neem contact op en we vertellen je meer over de mogelijkheden voor jouw evenement.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/fotobooth-alternatief' }])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/lifestyle/celebrating.jpg"
        imageAlt={c.imageAlt}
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
              <ul>
                {c.bullets.map((b, i) => (
                  <li key={i}><strong>{b.s}</strong> {b.t}</li>
                ))}
              </ul>
              <p>{c.p3}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <ComparisonTable />
      <PricingTable tiers={verhuurPricing} title={c.pricingTitle} subtitle={c.pricingSubtitle} />
      <Testimonials limit={4} />
      <FAQ faqs={getTopFaqs(locale, 5)} title={c.faqTitle} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
    </>
  )
}
