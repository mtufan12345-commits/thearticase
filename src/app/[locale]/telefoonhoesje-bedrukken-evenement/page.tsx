import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSplit from '@/components/sections/HeroSplit'
import EventTypes from '@/components/sections/EventTypes'
import StatsCounter from '@/components/sections/StatsCounter'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getFaqsByCategory } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Print Phone Cases at Your Event' : 'Telefoonhoesje Bedrukken op Evenement',
    description: isEn
      ? 'Print phone cases at your event. Guests pick a photo, we print it on a case. Ready within 2.5 minutes, 150+ phone models.'
      : 'Telefoonhoesjes bedrukken op je evenement. Gasten kiezen een foto, wij printen het op een hoesje. Klaar binnen 2,5 minuten, 150+ telefoonmodellen.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/telefoonhoesje-bedrukken-evenement`,
      languages: {
        nl: 'https://thearticase.nl/nl/telefoonhoesje-bedrukken-evenement',
        en: 'https://thearticase.nl/en/telefoonhoesje-bedrukken-evenement',
        'x-default': 'https://thearticase.nl/nl/telefoonhoesje-bedrukken-evenement',
      },
    },
  }
}

export default async function TelefoonhoesjeBedrukkenEvenementPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Print Phone Cases at Your Event',
    title: 'Print Phone Cases',
    highlight: 'At Your Event',
    description: 'Guests pick a photo, we print it on a case. Ready within 2.5 minutes. More fun than a photo booth, and they take something home with them.',
    imageAlt: 'Group of people at an event with custom cases',
    h1a: 'Printing Phone Cases at Your',
    h1b: 'Event',
    p1: 'A flyer ends up in the bin. A business card in a drawer. But a phone case? Your guests hold that every day. Every time they pick up their phone, they see your event.',
    p2: 'We come to your location with the machine. Guests pick their phone model, take a selfie or upload a photo, and within 2.5 minutes they have a case in TPU, silicone or hardcase. That is it.',
    h3: 'Why print phone cases at your event?',
    bullets: [
      { s: 'Interactive:', t: 'Guests are actively involved instead of passively watching' },
      { s: 'Personal:', t: 'Each case is unique and self-designed' },
      { s: 'Practical:', t: 'A gift guests use every day' },
      { s: 'Viral:', t: 'Guests share their creation on social media' },
      { s: 'Branded:', t: 'Optionally featuring your company logo or event branding' },
      { s: 'Fast:', t: 'Ready within 2.5 minutes, no queues' },
    ],
    p3: 'We take care of everything: the machine, an operator, all materials and the setup and breakdown. You just enjoy the reactions of your guests.',
    faqTitle: 'Questions About Printing Cases at Events',
    ctaTitle: 'Print Cases at Your Event?',
    ctaDesc: 'Tell us about your event and we will send a no-obligation quote.',
    citationQ: 'Can I have phone cases printed at my event?',
    citationA: 'Yes, TheArtiCase comes to your event with a full phone case printer. Guests design their own case on the touchscreen and take it home within 2.5 minutes. Including operator, cases, ink and transport. From €395 per half day.',
  } : {
    breadcrumb: 'Telefoonhoesje Bedrukken Evenement',
    title: 'Telefoonhoesjes Bedrukken',
    highlight: 'Op Je Evenement',
    description: 'Gasten kiezen een foto, wij printen het op een hoesje. Klaar binnen 2,5 minuten. Leukere activiteit dan een fotobooth, en ze houden er iets aan over.',
    imageAlt: 'Groep mensen bij een evenement met custom hoesjes',
    h1a: 'Telefoonhoesjes Bedrukken op je',
    h1b: 'Evenement',
    p1: 'Een flyer belandt in de prullenbak. Een visitekaartje in een la. Maar een telefoonhoesje? Dat hebben je gasten elke dag in hun hand. Elke keer dat ze hun telefoon pakken, zien ze jouw evenement.',
    p2: 'Wij komen met de machine op locatie. Gasten kiezen hun telefoonmodel, maken een selfie of uploaden een foto, en binnen 2,5 minuten hebben ze een hoesje in TPU, silicone of hardcase. Dat is het.',
    h3: 'Waarom telefoonhoesjes bedrukken op je evenement?',
    bullets: [
      { s: 'Interactief:', t: 'Gasten zijn actief bezig in plaats van passief toekijken' },
      { s: 'Persoonlijk:', t: 'Elk hoesje is uniek en zelfontworpen' },
      { s: 'Praktisch:', t: 'Een cadeau dat gasten dagelijks gebruiken' },
      { s: 'Viraal:', t: 'Gasten delen hun creatie op social media' },
      { s: 'Branded:', t: 'Optioneel met bedrijfslogo of evenement-branding' },
      { s: 'Snel:', t: 'Klaar binnen 2,5 minuten, geen wachtrij' },
    ],
    p3: 'Wij verzorgen alles: de machine, een operator, alle materialen en de op- en afbouw. Jij hoeft alleen te genieten van de reacties van je gasten.',
    faqTitle: 'Vragen over Telefoonhoesjes Bedrukken op Evenementen',
    ctaTitle: 'Hoesjes Bedrukken op je Event?',
    ctaDesc: 'Vertel ons over je evenement en we sturen je een vrijblijvende offerte.',
    citationQ: 'Kan ik telefoonhoesjes laten bedrukken op mijn evenement?',
    citationA: 'Ja, TheArtiCase komt met een volledige telefoonhoesje printer naar je evenement. Gasten ontwerpen hun eigen hoesje via het touchscreen en nemen het binnen 2,5 minuten mee. Inclusief operator, hoesjes, inkt en transport. Vanaf €395 per dagdeel.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/telefoonhoesje-bedrukken-evenement' }])} />
      <HeroSplit
        title={c.title}
        highlight={c.highlight}
        description={c.description}
        breadcrumbs={[{ label: c.breadcrumb }]}
        imageSrc="/images/lifestyle/group-fun.jpg"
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
              <h3>{c.h3}</h3>
              <ul>
                {c.bullets.map((b, i) => (
                  <li key={i}><strong>{b.s}</strong> {b.t}</li>
                ))}
              </ul>
              <p>{c.p3}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <EventTypes />
      <StatsCounter />
      <Testimonials limit={4} />
      <FAQ faqs={getFaqsByCategory(locale, 'evenementen')} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />

      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
