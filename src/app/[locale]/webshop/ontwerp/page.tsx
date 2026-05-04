import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import CaseDesigner from '@/components/webshop/CaseDesigner'
import FadeIn from '@/components/ui/FadeIn'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Design Your Case' : 'Ontwerp Je Hoesje',
    description: isEn
      ? 'Design your own phone case. Upload a photo, adjust it and order. All brands and models, shipped within 3 working days.'
      : 'Ontwerp je eigen telefoonhoesje. Upload een foto, pas het aan en bestel. Alle merken en modellen, verzending binnen 3 werkdagen.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/webshop/ontwerp`,
      languages: {
        nl: 'https://thearticase.nl/nl/webshop/ontwerp',
        en: 'https://thearticase.nl/en/webshop/ontwerp',
        'x-default': 'https://thearticase.nl/nl/webshop/ontwerp',
      },
    },
  }
}

export default async function OntwerpPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    crumbShop: 'Webshop',
    crumbDesign: 'Design',
    title: 'Case Designer',
    sub: 'Upload your photo and design your dream case',
    intro: "With our online case designer you design your own unique phone case in a few steps. Upload a photo, adjust the position and size, and see a live preview on your chosen case model. We print with professional UV ink that is scratch-resistant and colourfast. Choose from TPU, silicone or hardcase materials for more than 200 phone models. After ordering, your case is delivered within 3 working days. Not happy? You can tweak your design as often as you like before ordering.",
    citationQ: 'How do I design my own phone case online?',
    citationA: 'Upload your own photo or design, pick your phone model from 150+ options and order directly. The case is printed with UV-LED technology on premium TPU, silicone or polycarbonate. Shipping takes 3 working days.',
  } : {
    crumbShop: 'Webshop',
    crumbDesign: 'Ontwerp',
    title: 'Case Designer',
    sub: 'Upload je foto en ontwerp je droomhoesje',
    intro: 'Met onze online case designer ontwerp je in een paar stappen je eigen unieke telefoonhoesje. Upload een foto, pas de positie en het formaat aan, en bekijk direct een preview op het hoesjesmodel van jouw keuze. Wij printen met professionele UV-inkt die krasbestendig en kleurvast is. Kies uit TPU, silicone of hardcase materialen voor meer dan 200 telefoonmodellen. Na bestelling wordt je hoesje binnen 3 werkdagen geleverd. Niet tevreden? Je kunt je ontwerp onbeperkt aanpassen voordat je bestelt.',
    citationQ: 'Hoe ontwerp ik mijn eigen telefoonhoesje online?',
    citationA: 'Upload je eigen foto of design, kies je telefoonmodel uit 150+ opties en bestel direct. Het hoesje wordt geprint met UV-LED technologie op premium TPU, silicone of polycarbonaat. Verzending duurt 3 werkdagen.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: c.crumbShop, url: '/webshop' },
        { name: c.crumbDesign, url: '/webshop/ontwerp' },
      ])} />
      <div className="bg-hero-gradient pt-28 pb-8 relative z-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white text-center mb-2">{c.title}</h1>
          <p className="text-white/70 text-center">{c.sub}</p>
        </div>
      </div>
      <section className="py-8 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-gray-600 leading-relaxed text-center">{c.intro}</p>
          </FadeIn>
        </div>
      </section>
      <CaseDesigner />

      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
