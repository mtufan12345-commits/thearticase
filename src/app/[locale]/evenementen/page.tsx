import { Metadata } from 'next'
import HeroSimple from '@/components/sections/HeroSimple'
import EventTypes from '@/components/sections/EventTypes'
import StatsCounter from '@/components/sections/StatsCounter'
import Gallery from '@/components/sections/Gallery'
import VideoReel from '@/components/sections/VideoReel'
import Testimonials from '@/components/sections/Testimonials'
import CTASection from '@/components/sections/CTASection'
import StructuredData from '@/components/seo/StructuredData'
import CitationBlock from '@/components/seo/CitationBlock'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Phone Case Printer for Events' : 'Telefoonhoesje Printer voor Evenementen',
    description: isEn
      ? 'Rent a phone case printer for your event. Guests design a case with their own photo — ready within 2.5 minutes. Weddings, festivals, trade shows.'
      : 'Telefoonhoesje printer huren voor je evenement. Gasten maken een hoesje met eigen foto — klaar binnen 2,5 minuten. Bruiloften, festivals, beurzen,.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/evenementen`,
      languages: {
        nl: 'https://thearticase.nl/nl/evenementen',
        en: 'https://thearticase.nl/en/evenementen',
        'x-default': 'https://thearticase.nl/nl/evenementen',
      },
    },
  }
}

export default async function EvenementenPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Events',
    title: 'Events with',
    highlight: 'TheArtiCase',
    description: 'We come to your location with our printer. Guests design a case with their own photo — ready within 2.5 minutes.',
    imgAlt: 'Atmosphere at an event with TheArtiCase',
    galleryTitle: 'Photos from Our Events',
    videoTitle: "Videos from",
    videoHighlight: 'Events',
    videoSubtitle: 'Impressions of our phone case printers on location.',
    video1: 'Event atmosphere',
    video2: 'Guests at the printer',
    video3: 'Custom case being printed',
    citationQ: 'How does a phone case printer work at an event?',
    citationA: 'TheArtiCase brings a phone case printer to your location. Guests pick their phone model, take a selfie or upload a photo, and the machine prints it directly onto a case with UV ink. It takes about 2.5 minutes per case. Everything is taken care of: machine, operator, cases, and setup and breakdown.',
  } : {
    breadcrumb: 'Evenementen',
    title: 'Evenementen met',
    highlight: 'TheArtiCase',
    description: 'Wij komen op locatie met onze printer. Gasten maken een hoesje met eigen foto — klaar binnen 2,5 minuten.',
    imgAlt: 'Sfeerimpressie van een evenement met TheArtiCase',
    galleryTitle: "Foto's van Onze Evenementen",
    videoTitle: "Video's van",
    videoHighlight: 'Evenementen',
    videoSubtitle: 'Sfeerimpressies van onze telefoonhoesje printers op locatie.',
    video1: 'Evenement sfeer',
    video2: 'Gasten bij de printer',
    video3: 'Custom hoesje wordt geprint',
    citationQ: 'Hoe werkt een telefoonhoesje printer op een evenement?',
    citationA: 'TheArtiCase komt met een telefoonhoesje printer op locatie. Gasten kiezen hun telefoonmodel, maken een selfie of uploaden een foto, en de machine print het direct op een hoesje met UV-inkt. Het duurt circa 2,5 minuten per hoesje. Alles wordt verzorgd: machine, operator, hoesjes en op- en afbouw.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/evenementen' }])} />
      <HeroSimple
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        backgroundImage="/images/events/festival.webp"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[21/9] rounded-3xl overflow-hidden">
            <img width="1200" height="800" src="/images/hero/hero-party.jpg" alt={c.imgAlt} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
      <EventTypes />
      <StatsCounter />
      <Gallery title={c.galleryTitle} />
      <VideoReel
        title={c.videoTitle}
        highlight={c.videoHighlight}
        subtitle={c.videoSubtitle}
        videos={[
          { src: '/images/klanten/fotos/23.mp4', title: c.video1 },
          { src: '/images/klanten/fotos/20.mp4', title: c.video2 },
          { src: '/images/klanten/fotos/21.mp4', title: c.video3 },
        ]}
      />
      <Testimonials limit={4} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
      <CTASection />
    </>
  )
}
