import { Metadata } from 'next'
import HeroSplit from '@/components/sections/HeroSplit'
import HowItWorks from '@/components/sections/HowItWorks'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import CitationBlock from '@/components/seo/CitationBlock'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getTopFaqs } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Gift Idea for Your Event | Phone Case Printer' : 'Cadeau Idee voor Evenement | Telefoonhoesje Printer',
    description: isEn
      ? 'Looking for an original event gift? A custom phone case is personal, practical and ready in 2.5 minutes.'
      : 'Origineel cadeau-idee voor je evenement? Een custom telefoonhoesje is persoonlijk, praktisch en klaar in 2,5 minuten.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/cadeau-idee-evenement`,
      languages: {
        nl: 'https://thearticase.nl/nl/cadeau-idee-evenement',
        en: 'https://thearticase.nl/en/cadeau-idee-evenement',
        'x-default': 'https://thearticase.nl/nl/cadeau-idee-evenement',
      },
    },
  }
}

export default async function CadeauIdeeEvenementPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Event Gift Idea',
    title: 'Original Gift for Your',
    highlight: 'Event',
    description: "No throwaway goodie bag, no photo strip ending up in a drawer. A custom phone case is something guests hold in their hand every single day.",
    imgAlt: 'Guests with custom phone cases at an event',
    h1a: 'Why a Phone Case is the Best',
    h1b: 'Event Gift',
    p1: "Most event gifts get thrown away. Pens, flyers, sweets — fun at the moment, gone the next day. A phone case is different. It sits around someone's phone, and people pick up their phone 80 times a day.",
    p2: "It is also personal. Guests pick their own photo — a selfie, a group photo, something funny. That makes it more than a standard giveaway. And if you add a company logo, they see that every day too. Without feeling pushy.",
    comparisonTitle: 'Compare With Other',
    comparisonHighlight: 'Gifts',
    comparison: [
      { cadeau: 'Photo strip (photo booth)', plus: 'Fun in the moment', min: 'Ends up in a drawer' },
      { cadeau: 'Goodie bag', plus: 'Multiple items', min: 'Sweets and flyers — disposables' },
      { cadeau: 'Printed mug', plus: 'Practical', min: 'Breakable, awkward to take home' },
      { cadeau: 'Custom phone case', plus: 'Personal + daily use', min: 'Not everyone has a supported model (but we support 150+)' },
    ],
    whichTitle: 'For Which Events Does This',
    whichHighlight: 'Work?',
    events: [
      { title: 'Weddings', desc: 'Guests make a case with a wedding photo. A nicer keepsake than a thank-you note.' },
      { title: 'Birthdays', desc: "Every case is different because every guest picks their own photo. It doesn't get more personal." },
      { title: 'Corporate events', desc: "Team photo on a case. A nicer memory than a speech no one remembers." },
      { title: 'Trade shows', desc: 'Visitors come to your booth for a case. Better than a pen in a bag.' },
      { title: 'Festivals', desc: 'Festival photo on a case. Guests walk around with it and show it off.' },
      { title: 'Anniversaries', desc: 'Mark the moment. A case with the anniversary logo your colleagues see daily.' },
    ],
    citationQ: 'What is a good gift idea for an event?',
    citationA: 'A custom phone case is an original event gift. Guests pick their own photo, and TheArtiCase prints it within 2.5 minutes on a case in TPU, silicone or hardcase. It is personal, practical (daily use), and can be branded with your company logo. From €395 per half day, including operator and materials.',
    faqTitle: 'Frequently Asked Questions',
    ctaTitle: 'Original gift for your event?',
    ctaDesc: 'Get in touch and we will tell you more. Quotes are always no-obligation.',
  } : {
    breadcrumb: 'Cadeau Idee Evenement',
    title: 'Origineel Cadeau voor je',
    highlight: 'Evenement',
    description: 'Geen wegwerp-goodiebag, geen fotostrip die in een la belandt. Een custom telefoonhoesje is iets dat gasten elke dag in hun hand hebben.',
    imgAlt: 'Gasten met custom telefoonhoesjes op een evenement',
    h1a: 'Waarom een Telefoonhoesje het Beste',
    h1b: 'Evenement-Cadeau is',
    p1: 'De meeste cadeaus op evenementen worden weggegooid. Pennen, flyers, snoepjes — leuk op het moment, weg de volgende dag. Een telefoonhoesje niet. Dat zit om iemands telefoon, en die telefoon pakken ze 80 keer per dag.',
    p2: 'Het is ook persoonlijk. Gasten kiezen zelf hun foto — een selfie, een groepsfoto, iets grappigs. Dat maakt het geen standaard give-away, maar iets van henzelf. En als je er een bedrijfslogo op zet, zien ze dat ook elke dag. Zonder dat het opdringerig voelt.',
    comparisonTitle: 'Vergelijk met Andere',
    comparisonHighlight: 'Cadeaus',
    comparison: [
      { cadeau: 'Fotostrip (fotobooth)', plus: 'Leuk op het moment', min: 'Belandt in een la' },
      { cadeau: 'Goodiebag', plus: 'Meerdere items', min: 'Snoep en folders — wegwerpspullen' },
      { cadeau: 'Bedrukte mok', plus: 'Praktisch', min: 'Breekbaar, lastig mee te nemen' },
      { cadeau: 'Custom telefoonhoesje', plus: 'Persoonlijk + dagelijks gebruik', min: 'Niet iedereen heeft een ondersteund model (maar wij hebben er 150+)' },
    ],
    whichTitle: 'Voor Welke Evenementen Werkt',
    whichHighlight: 'Dit?',
    events: [
      { title: 'Bruiloften', desc: 'Gasten maken een hoesje met een trouwfoto. Mooier aandenken dan een bedankje.' },
      { title: 'Verjaardagen', desc: 'Elk hoesje is anders, want elke gast kiest zijn eigen foto. Persoonlijker wordt het niet.' },
      { title: 'Bedrijfsfeesten', desc: 'Teamfoto op een hoesje. Leukere herinnering dan een speech die niemand onthoudt.' },
      { title: 'Beurzen', desc: 'Bezoekers komen naar je stand voor een hoesje. Beter dan een pen in een tasje.' },
      { title: 'Festivals', desc: 'Festival-foto op een hoesje. Gasten lopen ermee rond en laten het aan anderen zien.' },
      { title: 'Jubilea', desc: "Markeer het moment. Een hoesje met het jubileumlogo dat collega\u2019s dagelijks zien." },
    ],
    citationQ: 'Wat is een goed cadeau-idee voor een evenement?',
    citationA: 'Een custom telefoonhoesje is een origineel evenement-cadeau. Gasten kiezen zelf een foto, en TheArtiCase print het binnen 2,5 minuten op een hoesje in TPU, silicone of hardcase. Het is persoonlijk, praktisch (dagelijks gebruik), en kan worden voorzien van een bedrijfslogo. Vanaf €395 per dagdeel, inclusief operator en materialen.',
    faqTitle: 'Veelgestelde Vragen',
    ctaTitle: 'Origineel cadeau voor je event?',
    ctaDesc: 'Neem contact op en we vertellen je meer. Offerte is altijd vrijblijvend.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/cadeau-idee-evenement' }])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/lifestyle/celebrating.jpg"
        imageAlt={c.imgAlt}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.h1a} <GradientText>{c.h1b}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{c.p1}</p>
              <p>{c.p2}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-8">
              {c.comparisonTitle} <GradientText>{c.comparisonHighlight}</GradientText>
            </h2>
            <div className="space-y-4">
              {c.comparison.map((item, i) => (
                <Card key={i} className="p-5">
                  <h3 className="font-heading font-bold text-gray-900 mb-2">{item.cadeau}</h3>
                  <div className="grid sm:grid-cols-2 gap-2 text-sm">
                    <p className="text-green-700"><span className="font-medium">+</span> {item.plus}</p>
                    <p className="text-red-600"><span className="font-medium">−</span> {item.min}</p>
                  </div>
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
              {c.whichTitle} <GradientText>{c.whichHighlight}</GradientText>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.events.map((item, i) => (
                <Card key={i} hover className="p-5">
                  <h3 className="font-heading font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <HowItWorks />

      <CitationBlock question={c.citationQ} answer={c.citationA} />

      <Testimonials limit={3} />
      <FAQ faqs={getTopFaqs(locale, 5)} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
    </>
  )
}
