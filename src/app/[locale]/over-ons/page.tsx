import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import StatsCounter from '@/components/sections/StatsCounter'
import VideoReel from '@/components/sections/VideoReel'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.overOns' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `https://thearticase.nl/${locale}/over-ons`,
      languages: {
        nl: 'https://thearticase.nl/nl/over-ons',
        en: 'https://thearticase.nl/en/over-ons',
        'x-default': 'https://thearticase.nl/nl/over-ons',
      },
    },
  }
}

export default async function OverOnsPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const copy = isEn
    ? {
        title: 'About',
        highlight: 'TheArtiCase',
        desc: 'Who we are, what we do, and why guests queue up for our printers.',
        breadcrumb: 'About Us',
        storyTitle: 'Our',
        storyHighlight: 'Story',
        storyP1:
          'TheArtiCase started from a simple observation: at every event people take photos on their phone, but nobody does anything with them in the moment. We do — we print that photo straight onto a phone case.',
        storyP2:
          'We are based in The Hague and travel with our machines across the Netherlands. Weddings, corporate parties, festivals, trade shows — wherever people come together, we are there with our printer.',
        storyP3:
          'The best part of this work: the faces of people when they see their case come out of the machine. That surprise is the reason we keep doing this, every single time.',
        missionTitle: 'Our',
        missionHighlight: 'Mission',
        missionP1:
          'At most events guests walk away with a goodie bag that ends up in a drawer. We give them something they carry in their pocket every day. That is the difference.',
        missionP2:
          'We want every event in the Netherlands to have the option to send guests home with a personal case. Not mass-produced, but something they made themselves.',
        whyTitle: 'Why',
        whyHighlight: 'TheArtiCase?',
        whyP1: 'We are not a big company with a sales department. We are two people with two machines who love what they do. And you can tell.',
        whyP2: 'Our printers run on UV-LED ink. It does not fade, it does not scratch off, and it looks the same a year later. We stand behind that.',
        whyP3: 'We handle everything ourselves: contact, setup, operation, teardown. No middlemen, no surprises.',
        videoTitle: 'Behind the',
        videoHighlight: 'Scenes',
        videoSub: 'A look at our work at events across the Netherlands.',
        video1: 'Checking the result',
        video2: 'On site at an event',
        video3: 'Unboxing a custom case',
        ctaTitle: 'Want to know more?',
        ctaDesc: 'Get in touch. We are happy to tell you more about what TheArtiCase can do for you.',
        citationQ: 'What is TheArtiCase?',
        citationA:
          'TheArtiCase is the first provider in the Netherlands of self-service vending machines that let visitors design and print their own phone case. The company is based in The Hague and deploys machines across the Netherlands for events, shopping malls, stations and theme parks.',
      }
    : {
        title: 'Over',
        highlight: 'TheArtiCase',
        desc: 'Wie we zijn, wat we doen, en waarom gasten in de rij staan voor onze printers.',
        breadcrumb: 'Over Ons',
        storyTitle: 'Ons',
        storyHighlight: 'Verhaal',
        storyP1:
          "TheArtiCase is begonnen met een simpele observatie: op elk evenement staan mensen met hun telefoon foto's te maken. Maar niemand deed er iets mee op dat moment. Wij wel — we printen die foto direct op een telefoonhoesje.",
        storyP2:
          'We zijn gevestigd in Den Haag en rijden met onze machines door heel Nederland. Bruiloften, bedrijfsfeesten, festivals, beurzen — als er mensen samenkomen, staan wij er met de printer.',
        storyP3:
          'Het leukste aan dit werk: de gezichten van mensen als ze hun hoesje uit de machine zien komen. Die verrassing is elke keer opnieuw de reden waarom we dit doen.',
        missionTitle: 'Onze',
        missionHighlight: 'Missie',
        missionP1:
          'Op de meeste evenementen krijgen gasten een goodiebag die in een la belandt. Wij geven ze iets dat ze elke dag in hun broekzak hebben. Dat is het verschil.',
        missionP2:
          'We willen dat elk evenement in Nederland de optie heeft om gasten met een persoonlijk hoesje naar huis te sturen. Geen massaproductie, maar iets dat je zelf hebt gemaakt.',
        whyTitle: 'Waarom',
        whyHighlight: 'TheArtiCase?',
        whyP1: 'We zijn geen groot bedrijf met een salesafdeling. We zijn twee mensen met twee machines die van hun werk houden. En dat merk je.',
        whyP2: 'Onze printers werken met UV-LED inkt. Die verkleurt niet, krast niet af, en ziet er na een jaar nog hetzelfde uit. Daar staan we achter.',
        whyP3: 'We regelen alles zelf: contact, opbouw, bediening, afbouw. Geen tussenpersonen, geen verrassingen.',
        videoTitle: 'Achter de',
        videoHighlight: 'Schermen',
        videoSub: 'Een kijkje in ons werk op evenementen door heel Nederland.',
        video1: 'Het resultaat bekijken',
        video2: 'Op locatie bij een evenement',
        video3: 'Unboxing van een custom hoesje',
        ctaTitle: 'Wil je meer weten?',
        ctaDesc: 'Neem contact met ons op. We vertellen je graag meer over wat TheArtiCase voor jou kan betekenen.',
        citationQ: 'Wat is TheArtiCase?',
        citationA:
          'TheArtiCase is de eerste aanbieder in Nederland van self-service vending machines waarmee bezoekers hun eigen telefoonhoesje ontwerpen en direct laten printen. Het bedrijf is gevestigd in Den Haag en levert machines door heel Nederland voor evenementen, winkelcentra, stations en pretparken.',
      }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: copy.breadcrumb, url: '/over-ons' }])} />
      <HeroSimple
        title={copy.title}
        highlight={copy.highlight}
        description={copy.desc}
        breadcrumbs={[{ label: copy.breadcrumb }]}
        backgroundImage="/images/hero/hero-event.webp"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {copy.storyTitle} <GradientText>{copy.storyHighlight}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{copy.storyP1}</p>
              <p>{copy.storyP2}</p>
              <p>{copy.storyP3}</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-16">
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              {copy.missionTitle} <GradientText>{copy.missionHighlight}</GradientText>
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none space-y-4">
              <p>{copy.missionP1}</p>
              <p>{copy.missionP2}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <FadeIn>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img width="1200" height="800" loading="lazy" src="/images/lifestyle/selfie.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8">
                  <img width="1200" height="800" loading="lazy" src="/images/cases/phone-hand.jpg" alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">
                {copy.whyTitle} <GradientText>{copy.whyHighlight}</GradientText>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{copy.whyP1}</p>
                <p>{copy.whyP2}</p>
                <p>{copy.whyP3}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <StatsCounter />
      <VideoReel
        title={copy.videoTitle}
        highlight={copy.videoHighlight}
        subtitle={copy.videoSub}
        videos={[
          { src: '/images/klanten/fotos/22.mp4', title: copy.video1 },
          { src: '/images/klanten/fotos/23.mp4', title: copy.video2 },
          { src: '/images/klanten/fotos/16.mp4', title: copy.video3 },
        ]}
      />
      <CTASection title={copy.ctaTitle} description={copy.ctaDesc} />
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
    </>
  )
}
