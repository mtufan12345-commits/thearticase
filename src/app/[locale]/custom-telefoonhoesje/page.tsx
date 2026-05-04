import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import HowItWorks from '@/components/sections/HowItWorks'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import Button from '@/components/ui/Button'
import { ArrowRightIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema, productSchema } from '@/lib/schema'
import { getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Design & Order a Custom Phone Case' : 'Custom Telefoonhoesje Ontwerpen & Bestellen',
    description: isEn
      ? 'Design your own custom phone case with a photo or design. Order online or print on location. Premium quality, from €19.95.'
      : 'Ontwerp je eigen custom telefoonhoesje met foto of design. Online bestellen of op locatie printen. Premium kwaliteit, vanaf €19,95.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/custom-telefoonhoesje`,
      languages: {
        nl: 'https://thearticase.nl/nl/custom-telefoonhoesje',
        en: 'https://thearticase.nl/en/custom-telefoonhoesje',
        'x-default': 'https://thearticase.nl/nl/custom-telefoonhoesje',
      },
    },
  }
}

export default async function CustomTelefoonhoesPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    title: 'Your Own Custom',
    highlight: 'Phone Case',
    description: 'Design a phone case that is truly yours. Upload your favourite photo, add text or pick from 80+ templates. Order online or print on location.',
    breadcrumb: 'Custom Phone Case',
    imageAlt: 'Custom printed phone case - Soul Screams design',
    ctaText: 'Start Designing',
    h2Part1: 'What is a Custom',
    h2Part2: 'Phone Case?',
    p1: 'A custom phone case is a case you design yourself with your own photo, design, text or logo. At TheArtiCase we print your design with professional UV-LED technology, giving photorealistic colours that will not fade or peel.',
    p2: 'You can get your custom phone case in two ways:',
    li1Strong: 'Order online:',
    li1: 'Design your case in our webshop and receive it within 3 working days.',
    li2Strong: 'Print on location:',
    li2: 'Rent a phone case printer for your event and let guests design their own case on the spot.',
    p3: "We support more than 200 phone models, including all popular iPhones, Samsung Galaxys, Google Pixels and more. Whether you want a case with a photo of your pet, a group photo, an inspiring quote or your company logo — anything is possible.",
    toWebshop: 'Go to the Webshop',
    faqTitle: 'Questions About Custom Phone Cases',
    ctaTitle: 'Ready to Design?',
    ctaDesc: 'Go to our webshop or contact us for a quote.',
    citationQ: 'How do I design my own phone case?',
    citationA: 'Via the TheArtiCase webshop you upload a photo or design, pick your phone model from 150+ options, and order the case. Prices start at €19.95. Shipping takes 3 working days and is free on orders above €25. You can also design your case live at one of our machines and take it home straight away.',
  } : {
    title: 'Je Eigen Custom',
    highlight: 'Telefoonhoesje',
    description: 'Ontwerp een telefoonhoesje dat écht van jou is. Upload je favoriete foto, voeg tekst toe of kies uit 80+ templates. Online bestellen of op locatie printen.',
    breadcrumb: 'Custom Telefoonhoesje',
    imageAlt: 'Custom geprint telefoonhoesje - Soul Screams design',
    ctaText: 'Start Ontwerpen',
    h2Part1: 'Wat is een Custom',
    h2Part2: 'Telefoonhoesje?',
    p1: 'Een custom telefoonhoesje is een hoesje dat je zelf ontwerpt met je eigen foto, design, tekst of logo. Bij TheArtiCase printen we je ontwerp met professionele UV-LED technologie, waardoor de kleuren fotorealistisch zijn en de print niet vervaagt of loslaat.',
    p2: 'Je kunt je custom telefoonhoesje op twee manieren krijgen:',
    li1Strong: 'Online bestellen:',
    li1: 'Ontwerp je hoesje in onze webshop en ontvang het binnen 3 werkdagen thuis',
    li2Strong: 'Op locatie printen:',
    li2: 'Huur een telefoonhoesje printer voor je evenement en laat gasten ter plekke hun eigen hoesje ontwerpen',
    p3: 'We ondersteunen meer dan 200 telefoonmodellen, waaronder alle populaire iPhones, Samsung Galaxy\u2019s, Google Pixels en meer. Of je nu een hoesje wilt met een foto van je huisdier, een groepsfoto, een inspirerende quote of je bedrijfslogo — alles is mogelijk.',
    toWebshop: 'Naar de Webshop',
    faqTitle: 'Vragen over Custom Telefoonhoesjes',
    ctaTitle: 'Klaar om te Ontwerpen?',
    ctaDesc: 'Ga naar onze webshop of neem contact op voor een offerte.',
    citationQ: 'Hoe ontwerp ik mijn eigen telefoonhoesje?',
    citationA: 'Via de webshop van TheArtiCase upload je een eigen foto of design, kies je je telefoonmodel uit 150+ opties, en bestel je het hoesje. Prijzen beginnen bij €19,95. Verzending duurt 3 werkdagen en is gratis bij bestellingen boven €25. Je kunt ook live bij een van onze machines ter plekke je hoesje ontwerpen en direct meenemen.',
  }

  return (
    <>
      <StructuredData data={[
        breadcrumbSchema([{ name: c.breadcrumb, url: '/custom-telefoonhoesje' }]),
        productSchema(c.breadcrumb, c.description, 19.95),
      ]} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/klanten/fotos/5.jpg"
        imageAlt={c.imageAlt}
        ctaText={c.ctaText}
        ctaHref="/webshop/ontwerp"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {c.h2Part1} <GradientText>{c.h2Part2}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{c.p1}</p>
              <p>{c.p2}</p>
              <ul>
                <li><strong>{c.li1Strong}</strong> {c.li1}</li>
                <li><strong>{c.li2Strong}</strong> {c.li2}</li>
              </ul>
              <p>{c.p3}</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-12 text-center">
            <Button href="/webshop" size="lg">
              {c.toWebshop} <ArrowRightIcon size={18} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <HowItWorks />
      <FAQ faqs={getFaqsByCategory(locale, 'algemeen')} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} ctaText={c.ctaText} ctaHref="/webshop/ontwerp" />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
