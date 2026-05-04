import { Metadata } from 'next'
import HeroSimple from '@/components/sections/HeroSimple'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
  title: 'Algemene Voorwaarden',
  description: 'De algemene voorwaarden van TheArtiCase voor verhuur, dienstverlening en webshop bestellingen.',
  alternates: {
      canonical: `https://thearticase.nl/${locale}/voorwaarden`,
      languages: {
        nl: 'https://thearticase.nl/nl/voorwaarden',
        en: 'https://thearticase.nl/en/voorwaarden',
        'x-default': 'https://thearticase.nl/nl/voorwaarden',
      },
    },
    robots: { index: false },
  }
}

export default function VoorwaardenPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: 'Voorwaarden', url: '/voorwaarden' }])} />
      <HeroSimple
        title="Algemene Voorwaarden"
        description="De voorwaarden voor onze dienstverlening en webshop."
        breadcrumbs={[{ label: 'Voorwaarden' }]}
        backgroundImage="/images/klanten/fotos/4.jpg"
      />
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg text-gray-600">

          <h2>1. Definities</h2>
          <p>In deze algemene voorwaarden wordt verstaan onder:</p>
          <p><strong>TheArtiCase:</strong> de onderneming gevestigd in Den Haag met KVK-nummer 99443619 die gepersonaliseerde telefoonhoesjes verkoopt en verhuurdiensten aanbiedt voor evenementen.</p>
          <p><strong>Klant:</strong> de natuurlijke persoon of rechtspersoon die een overeenkomst aangaat met TheArtiCase.</p>
          <p><strong>Overeenkomst:</strong> iedere afspraak tussen TheArtiCase en de klant met betrekking tot levering van producten of diensten.</p>
          <p><strong>Product(en):</strong> alle door TheArtiCase geleverde goederen, waaronder gepersonaliseerde telefoonhoesjes.</p>
          <p><strong>Dienst(en):</strong> alle door TheArtiCase geleverde diensten, waaronder verhuur en het verzorgen van activiteiten op evenementen.</p>
          <p><strong>Evenement:</strong> een door of namens de klant georganiseerd evenement waarbij TheArtiCase diensten levert.</p>

          <h2>2. Toepasselijkheid</h2>
          <ol>
            <li>Deze algemene voorwaarden zijn van toepassing op alle aanbiedingen, offertes, overeenkomsten en leveringen van TheArtiCase.</li>
            <li>Afwijkingen van deze voorwaarden zijn slechts geldig indien deze schriftelijk of elektronisch zijn overeengekomen.</li>
            <li>Deze voorwaarden zijn tevens van toepassing op toekomstige overeenkomsten tussen partijen.</li>
            <li>Eventuele algemene voorwaarden van de klant worden uitdrukkelijk van de hand gewezen.</li>
          </ol>

          <h2>3. Offertes en Overeenkomsten</h2>
          <ol>
            <li>Alle offertes en aanbiedingen van TheArtiCase zijn vrijblijvend, tenzij anders vermeld.</li>
            <li>Offertes zijn geldig gedurende 30 dagen na de datum van uitgifte.</li>
            <li>Een overeenkomst komt tot stand:
              <ul>
                <li>bij schriftelijke of elektronische bevestiging door de klant; of</li>
                <li>bij ontvangst van de overeengekomen aanbetaling.</li>
              </ul>
            </li>
            <li>Kennelijke fouten of vergissingen in offertes, prijsopgaven of publicaties binden TheArtiCase niet.</li>
          </ol>

          <h2>4. Prijzen</h2>
          <ol>
            <li>Alle prijzen zijn exclusief BTW, tenzij anders vermeld.</li>
            <li>Voor particuliere klanten worden prijzen inclusief BTW weergegeven.</li>
            <li>Eventuele verzendkosten, transportkosten of andere bijkomende kosten worden vooraf duidelijk vermeld.</li>
            <li>TheArtiCase behoudt zich het recht voor prijzen te wijzigen indien omstandigheden dit vereisen.</li>
          </ol>

          <h2>5. Betaling</h2>
          <ol>
            <li>Bij verhuur voor evenementen geldt een aanbetaling van 30% bij boeking.</li>
            <li>Het resterende bedrag dient uiterlijk 14 dagen na het evenement te worden voldaan, tenzij anders overeengekomen.</li>
            <li>Bij webshopbestellingen dient betaling direct bij bestelling plaats te vinden.</li>
            <li>Indien een betalingstermijn wordt overschreden, is de klant van rechtswege in verzuim.</li>
            <li>In dat geval is TheArtiCase gerechtigd wettelijke rente en eventuele incassokosten in rekening te brengen.</li>
          </ol>

          <h2>6. Levering en Uitvoering</h2>
          <ol>
            <li>TheArtiCase zal zich inspannen om producten en diensten binnen de afgesproken termijn te leveren.</li>
            <li>Leveringstermijnen zijn indicatief en geven geen recht op schadevergoeding bij overschrijding.</li>
            <li>Voor evenementen dient de klant zorg te dragen voor een geschikte locatie en benodigde faciliteiten, zoals elektriciteit en voldoende ruimte.</li>
          </ol>

          <h2>7. Annulering</h2>
          <ol>
            <li>Annulering van een evenement dient schriftelijk of elektronisch te gebeuren.</li>
            <li>Bij annulering gelden de volgende voorwaarden:
              <ul>
                <li>tot 14 dagen voor het evenement: volledige restitutie van de aanbetaling;</li>
                <li>binnen 14 dagen voor het evenement: 50% van het totaalbedrag verschuldigd;</li>
                <li>binnen 48 uur voor het evenement: het volledige bedrag verschuldigd.</li>
              </ul>
            </li>
            <li>Voor gepersonaliseerde producten geldt geen herroepingsrecht, conform artikel 6:230p BW, omdat het maatwerk betreft.</li>
          </ol>

          <h2>8. Intellectueel Eigendom</h2>
          <ol>
            <li>De klant behoudt het eigendom van geüploade afbeeldingen en ontwerpen.</li>
            <li>De klant garandeert dat aangeleverde content geen inbreuk maakt op rechten van derden.</li>
            <li>TheArtiCase mag gemaakte hoesjes gebruiken voor promotionele doeleinden, tenzij anders overeengekomen.</li>
          </ol>

          <h2>9. Aansprakelijkheid</h2>
          <ol>
            <li>TheArtiCase is niet aansprakelijk voor schade aan door de klant aangeleverde afbeeldingen of ontwerpen.</li>
            <li>De klant garandeert dat aangeleverde content geen inbreuk maakt op rechten van derden.</li>
            <li>TheArtiCase is niet aansprakelijk voor indirecte schade, waaronder gevolgschade, winstderving of reputatieschade.</li>
            <li>De aansprakelijkheid van TheArtiCase is beperkt tot het bedrag dat voor de betreffende overeenkomst is betaald.</li>
          </ol>

          <h2>10. Gebruik van Apparatuur bij Evenementen</h2>
          <ol>
            <li>De klant is verantwoordelijk voor zorgvuldig gebruik van door TheArtiCase geleverde apparatuur.</li>
            <li>Schade aan apparatuur veroorzaakt door de klant of bezoekers van het evenement kan aan de klant in rekening worden gebracht.</li>
            <li>De klant dient zorg te dragen voor een veilige en droge omgeving voor de apparatuur.</li>
          </ol>

          <h2>11. Overmacht</h2>
          <p>In geval van overmacht (technische storingen, extreme weersomstandigheden, ziekte) behoudt TheArtiCase het recht de overeenkomst te wijzigen of te ontbinden zonder dat de klant recht heeft op schadevergoeding.</p>

          <h2>12. Geschillen</h2>
          <p>Op alle overeenkomsten is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter in het arrondissement Oost-Brabant.</p>

          <p className="text-sm text-gray-400 mt-12">Laatst bijgewerkt: maart 2026</p>
        </div>
      </section>
    </>
  )
}
