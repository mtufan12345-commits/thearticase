import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'
import PricingTable from '@/components/sections/PricingTable'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import { HeartIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { getVerhuurPricing, getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Phone Case Printer at Your Wedding' : 'Telefoonhoesje Printer op je Bruiloft',
    description: isEn
      ? 'Phone case printer at your wedding. Guests design a case with a wedding photo or selfie — more fun than a photo booth, and they use it every day.'
      : 'Telefoonhoesje printer op je bruiloft. Gasten maken een hoesje met een trouwfoto of selfie — leuker dan een fotobooth, en ze gebruiken het elke dag.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/evenementen/bruiloft`,
      languages: {
        nl: 'https://thearticase.nl/nl/evenementen/bruiloft',
        en: 'https://thearticase.nl/en/evenementen/bruiloft',
        'x-default': 'https://thearticase.nl/nl/evenementen/bruiloft',
      },
    },
  }
}

export default async function BruiloftPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const verhuurPricing = getVerhuurPricing(locale)
  const faqs = getFaqsByCategory(locale, 'evenementen')

  const c = isEn ? {
    crumbEvents: 'Events',
    crumb: 'Wedding',
    title: 'Custom Cases at Your',
    highlight: 'Wedding',
    description: 'Give your guests a unique keepsake from your big day. Custom phone cases with your names, wedding date or a photo — a gift they use every day.',
    imgAlt: 'Custom phone cases at a wedding',
    featTitleA: 'Why TheArtiCase at Your',
    featTitleB: 'Wedding?',
    features: [
      'Custom wedding designs with your names and date',
      'Guests design a case with a photo of you or a selfie',
      'More fun than a photo booth — and guests actually use it',
      'A unique keepsake guests use every day',
      'Professional operator on site',
      'Choice of romantic templates',
    ],
    galleryImpressionA: 'Atmosphere From',
    galleryImpressionB: 'Weddings',
    imgs: [
      { src: '/images/events/bruiloft.webp', alt: 'Custom case at a wedding' },
      { src: '/images/events/bruiloft-detail.jpg', alt: 'Wedding case detail' },
      { src: '/images/events/wedding-party.jpg', alt: 'Wedding guests with their custom cases' },
    ],
    galleryTitle: 'Weddings With TheArtiCase',
    testimonialsTitle: 'What Couples Say',
    pricingTitle: 'Wedding Packages',
    pricingSubtitle: 'Specially put together for your wedding day',
    faqTitle: 'Wedding Questions',
    ctaTitle: 'Your Wedding, Our Cases',
    ctaDesc: 'Request a quote and make your big day even more special.',
    citationQ: 'Can I rent a phone case printer for my wedding?',
    citationA: 'Yes, TheArtiCase rents out phone case printers for weddings across the Netherlands. Guests design their own case with a photo of the celebration and take it home straight away as a keepsake. The machine comes with an operator and everything is included: cases, ink, transport and setup.',
  } : {
    crumbEvents: 'Evenementen',
    crumb: 'Bruiloft',
    title: 'Custom Hoesjes op Jullie',
    highlight: 'Bruiloft',
    description: 'Geef je gasten een uniek aandenken aan jullie grote dag. Custom telefoonhoesjes met jullie namen, trouwdatum of een foto — een cadeau dat ze dagelijks gebruiken.',
    imgAlt: 'Custom telefoonhoesjes op een bruiloft',
    featTitleA: 'Waarom TheArtiCase op je',
    featTitleB: 'Bruiloft?',
    features: [
      'Gepersonaliseerde trouwdesigns met jullie namen en datum',
      'Gasten maken een hoesje met een foto van jullie of een selfie',
      'Leuker dan een fotobooth — en gasten gebruiken het echt',
      'Uniek aandenken dat gasten dagelijks gebruiken',
      'Professionele operator aanwezig',
      'Keuze uit romantische templates',
    ],
    galleryImpressionA: 'Sfeerimpressie',
    galleryImpressionB: 'Bruiloften',
    imgs: [
      { src: '/images/events/bruiloft.webp', alt: 'Custom hoesje op een bruiloft' },
      { src: '/images/events/bruiloft-detail.jpg', alt: 'Detail van een bruiloftshoesje' },
      { src: '/images/events/wedding-party.jpg', alt: 'Bruiloftsgasten met hun custom hoesjes' },
    ],
    galleryTitle: 'Bruiloften met TheArtiCase',
    testimonialsTitle: 'Wat Bruidsparen Zeggen',
    pricingTitle: 'Bruiloft Pakketten',
    pricingSubtitle: 'Speciaal samengesteld voor jullie trouwdag',
    faqTitle: 'Vragen over Bruiloften',
    ctaTitle: 'Jullie Bruiloft, Onze Hoesjes',
    ctaDesc: 'Vraag een offerte aan en maak jullie grote dag nog specialer.',
    citationQ: 'Kan ik een telefoonhoesje printer huren voor mijn bruiloft?',
    citationA: 'Ja, TheArtiCase verhuurt telefoonhoesje printers voor bruiloften door heel Nederland. Gasten ontwerpen hun eigen hoesje met een foto van het feest en nemen het direct mee als aandenken. De machine wordt inclusief operator geleverd en alles is inbegrepen: hoesjes, inkt, transport en opbouw.',
  }

  return (
    <>
      <StructuredData data={[
        breadcrumbSchema([
          { name: c.crumbEvents, url: '/evenementen' },
          { name: c.crumb, url: '/evenementen/bruiloft' },
        ]),
        serviceSchema(isEn ? 'Phone Case Printer for Weddings' : 'Telefoonhoesje Printer voor Bruiloft', isEn ? 'Custom phone cases as a unique keepsake of your wedding day.' : 'Custom telefoonhoesjes als uniek aandenken aan jullie trouwdag.', '295'),
      ]} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[
          { label: c.crumbEvents, href: '/evenementen' },
          { label: c.crumb },
        ]}
        imageSrc="/images/events/bruiloft.webp"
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
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-pink-100 text-brand-pink-500 flex items-center justify-center">
                    <HeartIcon size={16} />
                  </div>
                  <p className="text-gray-700 text-sm">{feature}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.galleryImpressionA} <GradientText>{c.galleryImpressionB}</GradientText>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {c.imgs.map((img, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden group">
                  <img width="1200" height="800" src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Gallery title={c.galleryTitle} />
      <Testimonials filter="bruiloft" limit={4} title={c.testimonialsTitle} />
      <PricingTable tiers={verhuurPricing} title={c.pricingTitle} subtitle={c.pricingSubtitle} />
      <FAQ faqs={faqs} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
