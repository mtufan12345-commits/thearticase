import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import Testimonials from '@/components/sections/Testimonials'
import PricingTable from '@/components/sections/PricingTable'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import { CheckIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getVerhuurPricing, getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Phone Case Printer at Corporate Event' : 'Telefoonhoesje Printer op Bedrijfsfeest',
    description: isEn
      ? "Phone case printer at your corporate event. Colleagues design a case with a team photo or company logo. Includes operator and all materials."
      : "Telefoonhoesje printer op je bedrijfsfeest. Collega's maken een hoesje met teamfoto of bedrijfslogo. Inclusief operator en alle materialen.",
    alternates: {
      canonical: `https://thearticase.nl/${locale}/evenementen/bedrijfsfeest`,
      languages: {
        nl: 'https://thearticase.nl/nl/evenementen/bedrijfsfeest',
        en: 'https://thearticase.nl/en/evenementen/bedrijfsfeest',
        'x-default': 'https://thearticase.nl/nl/evenementen/bedrijfsfeest',
      },
    },
  }
}

export default async function BedrijfsfeestPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqsByCategory(locale, 'evenementen')

  const c = isEn ? {
    crumbEvents: 'Events',
    crumb: 'Corporate Event',
    title: 'Branded Cases for Your',
    highlight: 'Corporate Event',
    description: "Colleagues design a case with a team photo or company logo. A fun activity for staff parties, team building and anniversaries.",
    imgAlt: 'Branded phone cases at a corporate event',
    featTitleA: 'Business',
    featTitleB: 'Benefits',
    features: [
      'Fully branded with company logo and brand identity',
      'Team photos and group shots on cases',
      'Perfect for staff parties and anniversaries',
      'Invoice on company name possible',
      'Suitable for 50 to 500+ employees',
      'Operator takes care of everything',
    ],
    testimonialsTitle: 'What Companies Say',
    pricingTitle: 'Business Packages',
    faqTitle: 'Questions About Corporate Events',
    ctaTitle: 'Quote for Your Corporate Event?',
    ctaDesc: 'Get in touch for a tailored proposal for your company.',
    citationQ: 'How does a phone case printer work at a corporate event?',
    citationA: 'TheArtiCase brings a fully equipped machine to your corporate event. Employees design their own case with a company logo, team photo or personal design on the touchscreen. Within 2.5 minutes the case is printed and ready. Including operator and all materials.',
  } : {
    crumbEvents: 'Evenementen',
    crumb: 'Bedrijfsfeest',
    title: 'Branded Hoesjes voor je',
    highlight: 'Bedrijfsfeest',
    description: "Collega's maken een hoesje met een teamfoto of bedrijfslogo. Leuke activiteit voor personeelsfeesten, teambuilding en jubilea.",
    imgAlt: 'Branded telefoonhoesjes op een bedrijfsfeest',
    featTitleA: 'Zakelijke',
    featTitleB: 'Voordelen',
    features: [
      'Volledig branded met bedrijfslogo en huisstijl',
      "Teamfoto's en groepsfoto's op hoesjes",
      'Perfect voor personeelsfeesten en jubilea',
      'Factuur op bedrijfsnaam mogelijk',
      'Geschikt voor 50 tot 500+ medewerkers',
      'Operator verzorgt alles',
    ],
    testimonialsTitle: 'Wat Bedrijven Zeggen',
    pricingTitle: 'Zakelijke Pakketten',
    faqTitle: 'Vragen over Bedrijfsevenementen',
    ctaTitle: 'Offerte voor je Bedrijfsevenement?',
    ctaDesc: 'Neem contact op en ontvang een voorstel op maat voor je bedrijf.',
    citationQ: 'Hoe werkt een telefoonhoesje printer op een bedrijfsfeest?',
    citationA: 'TheArtiCase komt met een volledig uitgeruste machine naar uw bedrijfsfeest. Medewerkers ontwerpen hun eigen hoesje met een bedrijfslogo, teamfoto of persoonlijk design via het touchscreen. Binnen 2,5 minuten is het hoesje geprint en klaar. Inclusief operator en alle materialen.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: c.crumbEvents, url: '/evenementen' },
        { name: c.crumb, url: '/evenementen/bedrijfsfeest' },
      ])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[
          { label: c.crumbEvents, href: '/evenementen' },
          { label: c.crumb },
        ]}
        imageSrc="/images/events/bedrijfsfeest.jpg"
        imageAlt={c.imgAlt}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.featTitleA} <GradientText>{c.featTitleB}</GradientText>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.features.map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card hover className="p-6 flex items-start gap-4">
                  <CheckIcon size={18} className="text-brand-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">{feature}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Testimonials filter="bedrijfsfeest" limit={4} title={c.testimonialsTitle} />
      <PricingTable tiers={verhuurPricing} title={c.pricingTitle} />
      <FAQ faqs={faqs} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
