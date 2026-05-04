import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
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
    title: isEn ? 'Phone Case Printer at a Festival' : 'Telefoonhoesje Printer op Festival',
    description: isEn
      ? 'Phone case printer at your festival. Visitors design a case with their festival photo, ready within 2.5 minutes. Up to 300 cases per day.'
      : 'Telefoonhoesje printer op je festival. Bezoekers maken een hoesje met hun festivalfoto, klaar binnen 2,5 minuten. Tot 300 hoesjes per dag.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/evenementen/festival`,
      languages: {
        nl: 'https://thearticase.nl/nl/evenementen/festival',
        en: 'https://thearticase.nl/en/evenementen/festival',
        'x-default': 'https://thearticase.nl/nl/evenementen/festival',
      },
    },
  }
}

export default async function FestivalPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const faqs = getFaqsByCategory(locale, 'evenementen')

  const c = isEn ? {
    crumbEvents: 'Events',
    crumb: 'Festival',
    title: 'Custom Cases at',
    highlight: 'Festivals',
    description: 'Visitors design a case with their festival photo. Featuring your logo, ready within 2.5 minutes. Up to 300 cases per day.',
    imgAlt: 'Custom phone cases at a festival',
    featTitleA: 'Festival',
    featTitleB: 'Benefits',
    features: [
      'High throughput: 40+ cases per hour',
      'Festival-proof setup with cover',
      'Branded with festival logo and artwork',
      'Social media sharing feature',
      'Multiple machines available for large festivals',
      'Experience at festivals across the Netherlands',
    ],
    longP: "A phone case printer is the perfect addition to any festival. Visitors create a unique keepsake on the spot with their own festival photo, group selfie or a design in the festival's style. Our festival-proof setup handles outdoor conditions and comes with an experienced operator who guides the entire process. By integrating the festival logo and artwork into the cases, you create a powerful marketing moment that visitors remember and share on social media.",
    testimonialsTitle: 'What Festival Goers Say',
    faqTitle: 'Festival Questions',
    ctaTitle: 'Need a Festival Activation?',
    ctaDesc: 'Get in touch for a proposal for your festival.',
    citationQ: 'What does a phone case printer cost at a festival?',
    citationA: 'Festival pricing depends on the duration and expected visitor numbers. TheArtiCase supplies the machine including operator, cases, ink and transport. Contact us for a tailored quote at info@thearticase.nl or call 06 5885 6578.',
  } : {
    crumbEvents: 'Evenementen',
    crumb: 'Festival',
    title: 'Custom Hoesjes op',
    highlight: 'Festivals',
    description: 'Bezoekers maken een hoesje met hun festivalfoto. Met jullie logo, binnen 2,5 minuten klaar. Tot 300 hoesjes per dag.',
    imgAlt: 'Custom telefoonhoesjes op een festival',
    featTitleA: 'Festival',
    featTitleB: 'Voordelen',
    features: [
      'Hoge doorvoer: 40+ hoesjes per uur',
      'Festival-proof setup met overkapping',
      'Branded met festival logo en artwork',
      'Social media deelfunctie',
      'Meerdere machines mogelijk voor grote festivals',
      'Ervaring met festivals door heel Nederland',
    ],
    longP: 'Een telefoonhoesje printer is de perfecte toevoeging aan elk festival. Bezoekers maken ter plekke een uniek aandenken met hun eigen festivalfoto, groepsselfie of een design in de stijl van het festival. Onze festival-proof opstelling is bestand tegen buitenomstandigheden en wordt geleverd met een ervaren operator die het volledige proces begeleidt. Door het festival-logo en artwork te integreren in de hoesjes, ontstaat een krachtig marketingmoment dat bezoekers lang bijblijft en op social media wordt gedeeld.',
    testimonialsTitle: 'Wat Festivalbezoekers Zeggen',
    faqTitle: 'Vragen over Festivals',
    ctaTitle: 'Festival Activatie Nodig?',
    ctaDesc: 'Neem contact op voor een voorstel voor jouw festival.',
    citationQ: 'Wat kost een telefoonhoesje printer op een festival?',
    citationA: 'De kosten voor een telefoonhoesje printer op een festival hangen af van de duur en het verwachte aantal bezoekers. TheArtiCase levert de machine inclusief operator, hoesjes, inkt en transport. Neem contact op voor een offerte op maat via info@thearticase.nl of bel 06 5885 6578.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: c.crumbEvents, url: '/evenementen' },
        { name: c.crumb, url: '/evenementen/festival' },
      ])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[
          { label: c.crumbEvents, href: '/evenementen' },
          { label: c.crumb },
        ]}
        imageSrc="/images/events/festival.webp"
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
            {c.features.map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card hover className="p-6 flex items-start gap-4">
                  <CheckIcon size={18} className="text-brand-pink-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">{f}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-gray-600 leading-relaxed">{c.longP}</p>
          </FadeIn>
        </div>
      </section>
      <Testimonials filter="festival" limit={4} title={c.testimonialsTitle} />
      <FAQ faqs={faqs} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
