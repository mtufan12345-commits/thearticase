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
import { CheckIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Branded Phone Cases | Cases with Logo' : 'Branded Telefoonhoesjes | Hoesjes met Logo',
    description: isEn
      ? 'Branded phone cases with your company logo. Print cases at events, trade shows or as corporate gifts. Printed on location within 2.5 minutes.'
      : 'Branded telefoonhoesjes met jullie bedrijfslogo. Laat hoesjes bedrukken op events, beurzen of als relatiegeschenk. Op locatie geprint binnen 2,5 minuten.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/branded-telefoonhoesjes`,
      languages: {
        nl: 'https://thearticase.nl/nl/branded-telefoonhoesjes',
        en: 'https://thearticase.nl/en/branded-telefoonhoesjes',
        'x-default': 'https://thearticase.nl/nl/branded-telefoonhoesjes',
      },
    },
  }
}

export default async function BrandedTelefoonhoesjesPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Branded Phone Cases',
    title: 'Branded',
    highlight: 'Phone Cases',
    description: "Your logo on a phone case. Printed on location, within 2.5 minutes, while customers or colleagues watch. No minimum order, no lead time.",
    imageAlt: 'Branded phone case with company logo',
    h1a: 'Why Branded',
    h1b: 'Cases?',
    p1: "A pen with a logo ends up in a drawer. A flyer in the bin. But a phone case? People hold that every single day. Branded phone cases are corporate gifts that people actually use.",
    p2: "With TheArtiCase you print cases on location. At a trade show, corporate event, customer event or product launch. Guests pick a photo or design, we add your logo, and within 2.5 minutes the case is ready in TPU, silicone or hardcase. That is the whole story.",
    whenTitleA: 'When Do Branded Cases Work',
    whenTitleB: 'Best?',
    when: [
      { title: 'Trade Shows & Expos', desc: 'Pull visitors to your booth. A case with your logo is worth more than a piece of candy.' },
      { title: 'Product Launches', desc: 'Let guests make a case featuring your new product. They will share it on social media automatically.' },
      { title: 'Customer Events', desc: 'Give customers something personal. They will think of you every time they pick up their phone.' },
      { title: 'Team Days', desc: 'Team photo on a case. Costs less than an outing, but the memory sticks around much longer.' },
    ],
    whatTitleA: 'What Do You Get From',
    whatTitleB: 'Us?',
    what: [
      'Your logo on every case',
      'Guests pick their own photo alongside',
      'Printer + operator on location',
      'All materials included',
      '150+ phone models',
      'Invoice on company name',
      'No minimum order',
      'Quote within 24 hours',
    ],
    citationQ: 'Can I have phone cases printed with our company logo?',
    citationA: 'Yes. TheArtiCase prints phone cases with your company logo on location. At trade shows, corporate events or customer events. Guests pick a photo, we add the logo, and the case is ready within 2.5 minutes. Including operator and materials, from €395 per half day.',
    faqTitle: 'Questions About Branded Cases',
    ctaTitle: 'Cases With Your Logo?',
    ctaDesc: 'Get in touch and we will discuss the options for your event.',
  } : {
    breadcrumb: 'Branded Telefoonhoesjes',
    title: 'Branded',
    highlight: 'Telefoonhoesjes',
    description: "Jullie logo op een telefoonhoesje. Geprint op locatie, binnen 2,5 minuten, terwijl klanten of collega\u2019s toekijken. Geen minimale afname, geen levertijd.",
    imageAlt: 'Branded telefoonhoesje met bedrijfslogo',
    h1a: 'Waarom Branded',
    h1b: 'Hoesjes?',
    p1: 'Een pen met logo belandt in een la. Een flyer in de prullenbak. Maar een telefoonhoesje? Dat heeft iemand elke dag in zijn hand. Branded telefoonhoesjes zijn relatiegeschenken die mensen echt gebruiken.',
    p2: 'Met TheArtiCase laat je hoesjes bedrukken op locatie. Op een beurs, bedrijfsfeest, klantenevent of productlancering. Gasten kiezen een foto of design, wij voegen jullie logo toe, en binnen 2,5 minuten is het hoesje klaar in TPU, silicone of hardcase. Dat is het hele verhaal.',
    whenTitleA: 'Wanneer Werken Branded Hoesjes het',
    whenTitleB: 'Best?',
    when: [
      { title: 'Beurzen & Expo\u2019s', desc: 'Trek bezoekers naar je stand. Een hoesje met logo is waardevoller dan een snoepje.' },
      { title: 'Productlanceringen', desc: 'Laat gasten een hoesje maken met jullie nieuwe product erop. Delen ze vanzelf op social media.' },
      { title: 'Klantevents', desc: 'Geef klanten iets persoonlijks mee. Ze denken dagelijks aan jullie als ze hun telefoon pakken.' },
      { title: 'Personeelsdagen', desc: 'Teamfoto op een hoesje. Kost minder dan een uitje, maar de herinnering blijft langer hangen.' },
    ],
    whatTitleA: 'Wat Krijg je van',
    whatTitleB: 'Ons?',
    what: [
      'Jullie logo op elk hoesje',
      'Gasten kiezen zelf hun foto erbij',
      'Printer + operator op locatie',
      'Alle materialen inbegrepen',
      '150+ telefoonmodellen',
      'Factuur op bedrijfsnaam',
      'Geen minimale afname',
      'Offerte binnen 24 uur',
    ],
    citationQ: 'Kan ik telefoonhoesjes laten bedrukken met ons bedrijfslogo?',
    citationA: 'Ja. TheArtiCase print telefoonhoesjes met jullie bedrijfslogo op locatie. Op beurzen, bedrijfsfeesten of klantevents. Gasten kiezen een foto, wij voegen het logo toe, en het hoesje is binnen 2,5 minuten klaar. Inclusief operator en materialen, vanaf €395 per dagdeel.',
    faqTitle: 'Vragen over Branded Hoesjes',
    ctaTitle: 'Hoesjes met Jullie Logo?',
    ctaDesc: 'Neem contact op en we bespreken de mogelijkheden voor jullie event.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/branded-telefoonhoesjes' }])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/cases/custom-case-1.webp"
        imageAlt={c.imageAlt}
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
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.whenTitleA} <GradientText>{c.whenTitleB}</GradientText>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.when.map((item, i) => (
                <Card key={i} hover className="p-6">
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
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
              {c.whatTitleA} <GradientText>{c.whatTitleB}</GradientText>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.what.map((item, i) => (
                <Card key={i} className="p-4 flex items-center gap-3">
                  <CheckIcon size={18} className="text-brand-pink-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <HowItWorks />

      <CitationBlock question={c.citationQ} answer={c.citationA} />

      <Testimonials filter="bedrijfsfeest" limit={3} />
      <FAQ faqs={getFaqsByCategory(locale, 'evenementen')} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
    </>
  )
}
