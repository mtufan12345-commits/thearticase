import { Metadata } from 'next'
import HeroSimple from '@/components/sections/HeroSimple'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
  title: 'Privacybeleid',
  description: 'Het privacybeleid van TheArtiCase. Hoe wij omgaan met je persoonsgegevens.',
  alternates: {
      canonical: `https://thearticase.nl/${locale}/privacy`,
      languages: {
        nl: 'https://thearticase.nl/nl/privacy',
        en: 'https://thearticase.nl/en/privacy',
        'x-default': 'https://thearticase.nl/nl/privacy',
      },
    },
    robots: { index: false },
  }
}

export default function PrivacyPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: 'Privacy', url: '/privacy' }])} />
      <HeroSimple
        title="Privacybeleid"
        description="Hoe wij omgaan met je persoonsgegevens."
        breadcrumbs={[{ label: 'Privacy' }]}
        backgroundImage="/images/klanten/fotos/4.jpg"
      />
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-gray-600">
          <h2>1. Wie zijn wij?</h2>
          <p>TheArtiCase, gevestigd aan de Hoogeveenlaan 6, 2545 TR Den Haag (KVK: 99443619), is verantwoordelijk voor de verwerking van persoonsgegevens zoals weergegeven in dit privacybeleid.</p>

          <h2>2. Welke gegevens verzamelen wij?</h2>
          <p>Wij verzamelen de volgende persoonsgegevens:</p>
          <ul>
            <li>Naam en contactgegevens (bij offerte-aanvragen en bestellingen)</li>
            <li>E-mailadres</li>
            <li>Telefoonnummer</li>
            <li>Bedrijfsgegevens (bij zakelijke aanvragen)</li>
            <li>Geüploade afbeeldingen (bij het ontwerpen van hoesjes)</li>
          </ul>

          <h2>3. Waarvoor gebruiken wij je gegevens?</h2>
          <p>Wij gebruiken je gegevens uitsluitend voor:</p>
          <ul>
            <li>Het verwerken van offertes en bestellingen</li>
            <li>Het beantwoorden van vragen</li>
            <li>Het uitvoeren van onze dienstverlening</li>
          </ul>

          <h2>4. Hoe lang bewaren wij gegevens?</h2>
          <p>Wij bewaren persoonsgegevens niet langer dan strikt noodzakelijk. Contactgegevens worden maximaal 2 jaar bewaard na het laatste contact.</p>

          <h2>5. Delen met derden</h2>
          <p>Wij delen je gegevens niet met derden, tenzij dit noodzakelijk is voor de uitvoering van onze dienstverlening (bijvoorbeeld bezorging van bestellingen).</p>

          <h2>6. Cookies</h2>
          <p>Onze website gebruikt functionele cookies en analytische cookies (geanonimiseerd) om de website te verbeteren.</p>

          <h2>7. Je rechten</h2>
          <p>Je hebt het recht om je persoonsgegevens in te zien, te corrigeren of te verwijderen. Neem contact op via info@thearticase.nl.</p>

          <h2>8. Contact</h2>
          <p>Voor vragen over dit privacybeleid kun je contact opnemen via info@thearticase.nl.</p>

          <p className="text-sm text-gray-400 mt-12">Laatst bijgewerkt: maart 2026</p>
        </div>
      </section>
    </>
  )
}
