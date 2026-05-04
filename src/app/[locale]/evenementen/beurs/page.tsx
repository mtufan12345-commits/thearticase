import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import ComparisonTable from '@/components/sections/ComparisonTable'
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
    title: isEn ? 'Phone Case Printer at Trade Show & Expo' : 'Telefoonhoesje Printer op Beurs & Expo',
    description: isEn
      ? 'A phone case printer at your booth attracts visitors and sparks conversations. Cases with your logo. Includes operator.'
      : 'Telefoonhoesje printer op je beursstand trekt bezoekers en levert gesprekken op. Hoesjes met jullie logo. Inclusief operator.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/evenementen/beurs`,
      languages: {
        nl: 'https://thearticase.nl/nl/evenementen/beurs',
        en: 'https://thearticase.nl/en/evenementen/beurs',
        'x-default': 'https://thearticase.nl/nl/evenementen/beurs',
      },
    },
  }
}

export default async function BeursPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const faqs = getFaqsByCategory(locale, 'evenementen')

  const c = isEn ? {
    crumbEvents: 'Events',
    crumb: 'Trade Show',
    title: 'Branded Cases at the',
    highlight: 'Trade Show',
    description: 'Generate leads and pull visitors to your booth. A branded phone case is the most effective giveaway — guests use it every day.',
    imgAlt: 'Happy visitors showing their custom case at a trade show',
    featTitleA: 'Why Cases at the',
    featTitleB: 'Trade Show?',
    features: [
      'Pull visitors to your booth with a unique activation',
      'Lead generation via registration before designing a case',
      'Fully branded interface with your corporate identity',
      'Compact footprint fits any booth',
      'Higher ROI than traditional giveaways',
      'Data capture and analytics report afterwards',
    ],
    galleryA: 'On the',
    galleryB: 'Show Floor',
    imgs: [
      { src: '/images/klanten/fotos/18.jpg', alt: 'Woman smiling with custom case at trade show' },
      { src: '/images/klanten/fotos/19.jpg', alt: 'Two women showing their custom cases at a trade show' },
      { src: '/images/klanten/fotos/17.jpg', alt: 'Visitors with custom case at a trade show' },
    ],
    testimonialsTitle: 'What Exhibitors Say',
    faqTitle: 'Trade Show Questions',
    ctaTitle: 'Stand Out at the Trade Show?',
    ctaDesc: 'Get in touch for a proposal for your trade show presence.',
    citationQ: 'What do you get from a phone case printer at a trade show?',
    citationA: 'A phone case printer pulls visitors to your booth and generates leads. Visitors register, design a case with your branding and take it home straight away. The result: more booth traffic, more leads, and a tangible promotional item people use every day.',
  } : {
    crumbEvents: 'Evenementen',
    crumb: 'Beurs',
    title: 'Branded Hoesjes op de',
    highlight: 'Beurs',
    description: 'Genereer leads en trek bezoekers naar je stand. Een branded telefoonhoesje is de meest effectieve give-away — gasten gebruiken het dagelijks.',
    imgAlt: 'Blije bezoekers tonen hun custom hoesje op een beurs',
    featTitleA: 'Waarom Hoesjes op de',
    featTitleB: 'Beurs?',
    features: [
      'Trek bezoekers naar je stand met een unieke activatie',
      'Lead generation via registratie bij het hoesje maken',
      'Volledig branded interface met bedrijfshuisstijl',
      'Compact formaat past op elke beursstand',
      'Hogere ROI dan traditionele give-aways',
      'Data capture en analytics rapport na afloop',
    ],
    galleryA: 'Op de',
    galleryB: 'Beursvloer',
    imgs: [
      { src: '/images/klanten/fotos/18.jpg', alt: 'Vrouw lachend met custom hoesje op beurs' },
      { src: '/images/klanten/fotos/19.jpg', alt: 'Twee vrouwen tonen hun custom hoesjes op beurs' },
      { src: '/images/klanten/fotos/17.jpg', alt: 'Bezoekers met custom hoesje op beurs' },
    ],
    testimonialsTitle: 'Wat Exposanten Zeggen',
    faqTitle: 'Vragen over Beurzen',
    ctaTitle: 'Beursstand Opvallen?',
    ctaDesc: 'Neem contact op voor een voorstel voor jouw beursdeelname.',
    citationQ: 'Wat levert een telefoonhoesje printer op een beurs op?',
    citationA: 'Een telefoonhoesje printer trekt standgangers naar uw beursstand en genereert leads. Bezoekers registreren zich, ontwerpen een hoesje met uw bedrijfsbranding en nemen het direct mee. Het resultaat: meer standverkeer, meer leads en een tastbaar promotieartikel dat dagelijks wordt gebruikt.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: c.crumbEvents, url: '/evenementen' },
        { name: c.crumb, url: '/evenementen/beurs' },
      ])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[
          { label: c.crumbEvents, href: '/evenementen' },
          { label: c.crumb },
        ]}
        imageSrc="/images/klanten/fotos/17.jpg"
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
                  <CheckIcon size={18} className="text-brand-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">{f}</p>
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
              {c.galleryA} <GradientText>{c.galleryB}</GradientText>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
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

      <ComparisonTable />
      <Testimonials filter="beurs" limit={4} title={c.testimonialsTitle} />
      <FAQ faqs={faqs} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
