import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import CTASection from '@/components/sections/CTASection'
import FAQ from '@/components/sections/FAQ'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import GradientText from '@/components/ui/GradientText'
import { ArrowRightIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Become a Location Partner' : 'Word Locatiepartner',
    description: isEn
      ? 'Have TheArtiCase install a phone case vending machine in your shop, mall or station. No investment needed, we take care of everything. Extra revenue.'
      : 'Laat TheArtiCase een telefoonhoesje printer vending machine plaatsen in jouw winkel, winkelcentrum of station. Geen investering nodig, wij regelen alles. Extra.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/partner`,
      languages: {
        nl: 'https://thearticase.nl/nl/partner',
        en: 'https://thearticase.nl/en/partner',
        'x-default': 'https://thearticase.nl/nl/partner',
      },
    },
  }
}

export default async function PartnerPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Partner',
    heroTitle: 'Become a Location Partner',
    heroDesc: 'Have TheArtiCase install a phone case printer vending machine in your shop, mall or station. No investment — we take care of everything.',
    whyTitleA: 'Why a Machine at',
    whyTitleB: 'Your Location',
    whyIntro: 'Maximise revenue per square metre without operational effort. A TheArtiCase machine attracts visitors, increases dwell time and generates direct income — fully managed.',
    partnerTypes: [
      { title: 'Shopping Centres & Malls', description: 'Place an ArtiCase machine near the entrance. Visitors design their case and take it home straight away. An interactive shopper experience.', image: '/images/locations/mall.jpg' },
      { title: 'Shops & Retail', description: 'Add a phone case printer to your shop as an extra revenue stream. Phone shops, gift shops, souvenir stores — anywhere customers pass by.', image: '/images/locations/retail.jpg' },
      { title: 'Stations & Airports', description: 'Travellers with waiting time are the ideal customer. A custom case as a souvenir or a way to kill time, paid for with card or contactless.', image: '/images/locations/station.jpg' },
      { title: 'Theme Parks & Attractions', description: 'Visitors take home a case as a memento of their day. With a photo of the roller coaster, mascot or group shot — better than a keychain.', image: '/images/locations/pretpark.jpg' },
    ],
    typesTitleA: 'Suitable for',
    typesTitleB: 'Any Location',
    steps: [
      { step: '1', title: 'Get in Touch', description: 'Tell us about your location, visitor numbers and available space.' },
      { step: '2', title: 'Location Check', description: 'We assess whether your location is a good fit and discuss the options.' },
      { step: '3', title: 'Installation', description: 'We deliver and install the machine. You do not have to do a thing.' },
      { step: '4', title: 'Earn', description: 'The machine runs, visitors print cases, and you receive your share.' },
    ],
    stepsTitleA: 'How Do You Become a',
    stepsTitleB: 'Partner?',
    benefits: [
      { title: 'First in the Netherlands', description: 'TheArtiCase is the first and only provider of this concept in the Netherlands. No competition — your location offers visitors something unique.' },
      { title: 'No Investment Needed', description: 'We provide the machine, cases, ink and everything that goes with it. You provide the location, we do the rest. No purchase cost, no risk.' },
      { title: 'Direct Revenue', description: 'Earn from day one through revenue sharing or a fixed monthly fee. The machine pays for itself — you benefit directly from every printed case.' },
      { title: 'More Visitors, Longer Dwell Time', description: 'The machine draws crowds and keeps visitors on-site longer. Customers share their case on social media — free exposure for your location.' },
      { title: '100% Self-Service', description: 'The machine runs fully automatically via a large touchscreen. No staff needed, no training, no hassle.' },
      { title: 'Fully Managed', description: 'TheArtiCase handles everything: transport, installation, restocking, maintenance, software updates and incident response. You really do not need to do a thing.' },
      { title: 'Your Branding, Your Look', description: 'The machine wrapping and on-screen interface are tailored to your brand identity and campaigns. The machine feels like part of your location.' },
      { title: 'Custom, Not Standard Contract', description: 'Every location is different. Term, fee, branding and placement — all agreed together. Temporary or permanent, it adapts to your needs.' },
    ],
    ctaContact: 'Get in Touch',
    machinesTitle: 'Our Machines',
    machinesSubtitle: 'Two models, the same high print quality. Pick the model that fits your space.',
    specs: { dimensions: 'Dimensions:', weight: 'Weight:', capacity: 'Capacity:', power: 'Power:', print: 'Print:', payment: 'Payment:' },
    paymentValue: 'Credit card, contactless',
    capacityPro: '588 cases',
    capacityGo: '315 cases',
    faqs: [
      { question: 'How much space does the machine need?', answer: 'The ArtiCase Pro is 130 x 243 x 88 cm (W x H x D). The ArtiCase Go is 85 x 92 x 201 cm. Both need a regular wall socket.', category: 'partner' },
      { question: 'Who restocks the machine?', answer: 'We take care of restocking cases and ink. Depending on the location we come by weekly or biweekly.', category: 'partner' },
      { question: 'How do I earn as a location partner?', answer: 'We work with revenue sharing or a fixed monthly fee. The exact terms depend on the location and expected volume.', category: 'partner' },
      { question: 'What if the machine breaks?', answer: 'TheArtiCase is responsible for maintenance and repairs. In the event of an issue we are on-site as quickly as possible.', category: 'partner' },
      { question: 'Can I also buy the machine?', answer: 'Yes, besides placement we also offer purchase and lease. Get in touch to discuss the options.', category: 'partner' },
      { question: 'Which locations are suitable?', answer: 'Locations with high foot traffic: malls, shops, stations, airports, theme parks, cinemas, hotels. A few hundred visitors per day is ideal.', category: 'partner' },
    ],
    faqTitle: 'Frequently Asked Questions for Partners',
    ctaTitle: 'Interested in a Partnership?',
    ctaDesc: 'Get in touch and find out whether your location is a good fit for a TheArtiCase machine.',
    citationQ: 'How do I become a location partner of TheArtiCase?',
    citationA: 'As a location partner TheArtiCase installs a phone case printer in your mall, shop, station or theme park. You invest nothing — TheArtiCase supplies, installs and maintains the machine completely. You receive a fee via revenue sharing or a fixed monthly amount.',
  } : {
    breadcrumb: 'Partner',
    heroTitle: 'Word Locatiepartner',
    heroDesc: 'Laat TheArtiCase een telefoonhoesje printer vending machine plaatsen in jouw winkel, mall of station. Geen investering, wij regelen alles.',
    whyTitleA: 'Waarom een Machine op',
    whyTitleB: 'Jouw Locatie',
    whyIntro: 'Maximaliseer omzet per m² zonder operationele inspanning. Een TheArtiCase machine trekt bezoekers, verhoogt de verblijfsduur en genereert direct inkomsten — volledig ontzorgd.',
    partnerTypes: [
      { title: 'Winkelcentra & Malls', description: 'Plaats een ArtiCase machine bij de ingang. Bezoekers ontwerpen hun hoesje en nemen het direct mee. Een interactieve shopperservaring.', image: '/images/locations/mall.jpg' },
      { title: 'Winkels & Retail', description: 'Voeg een telefoonhoesje printer toe aan je winkel als extra verdienmodel. Telefoonwinkels, cadeau-shops, souvenirwinkels — overal waar klanten langs komen.', image: '/images/locations/retail.jpg' },
      { title: 'Stations & Luchthavens', description: 'Reizigers met wachttijd zijn de ideale klant. Een custom hoesje als souvenir of tijdverdrijf, direct afgerekend met pin of creditcard.', image: '/images/locations/station.jpg' },
      { title: 'Pretparken & Attracties', description: 'Bezoekers nemen een hoesje mee als aandenken aan hun dag. Met foto van de achtbaan, mascotte of groepsfoto — leuker dan een sleutelhanger.', image: '/images/locations/pretpark.jpg' },
    ],
    typesTitleA: 'Geschikt voor',
    typesTitleB: 'Elke Locatie',
    steps: [
      { step: '1', title: 'Neem Contact Op', description: 'Vertel ons over je locatie, bezoekersaantallen en beschikbare ruimte.' },
      { step: '2', title: 'Locatie Check', description: 'Wij bekijken of jouw locatie geschikt is en bespreken de mogelijkheden.' },
      { step: '3', title: 'Installatie', description: 'Wij leveren en installeren de machine. Jij hoeft niks te doen.' },
      { step: '4', title: 'Verdienen', description: 'De machine draait, bezoekers printen hoesjes, en jij ontvangt je vergoeding.' },
    ],
    stepsTitleA: 'Hoe Word Je',
    stepsTitleB: 'Partner?',
    benefits: [
      { title: 'Eerste in Nederland', description: 'TheArtiCase is de eerste en enige aanbieder van dit concept in Nederland. Geen concurrentie — jouw locatie biedt bezoekers iets unieks.' },
      { title: 'Geen Investering Nodig', description: 'Wij leveren de machine, hoesjes, inkt en alles wat erbij komt kijken. Jij levert de locatie, wij doen de rest. Geen aanschafkosten, geen risico.' },
      { title: 'Direct Omzet Genereren', description: 'Verdien vanaf dag één via omzetdeling of een vast maandbedrag. De machine verdient zichzelf terug — jij profiteert direct van elke geprinte case.' },
      { title: 'Meer Bezoekers, Langere Verblijfsduur', description: 'De machine trekt publiek en houdt bezoekers langer vast. Klanten delen hun hoesje op social media — gratis exposure voor jouw locatie.' },
      { title: '100% Zelfbediening', description: 'De machine werkt volledig automatisch via een groot touchscreen. Geen personeel nodig, geen inwerktijd, geen gedoe.' },
      { title: 'Volledig Ontzorgd', description: 'TheArtiCase regelt alles: transport, installatie, bevoorrading, onderhoud, software-updates en storingsdienst. Jij hoeft letterlijk niets te doen.' },
      { title: 'Jouw Branding, Jouw Uitstraling', description: 'De wrapping van de machine en de interface op het scherm worden afgestemd op jouw huisstijl en campagnes. De machine voelt als onderdeel van jouw locatie.' },
      { title: 'Maatwerk, Geen Standaardcontract', description: 'Elke locatie is anders. Looptijd, vergoeding, branding en plaatsing — alles wordt samen bepaald. Tijdelijk of permanent, het past zich aan jouw wensen aan.' },
    ],
    ctaContact: 'Neem Contact Op',
    machinesTitle: 'Onze Machines',
    machinesSubtitle: 'Twee modellen, dezelfde hoge printkwaliteit. Kies het model dat past bij jouw ruimte.',
    specs: { dimensions: 'Afmetingen:', weight: 'Gewicht:', capacity: 'Capaciteit:', power: 'Vermogen:', print: 'Print:', payment: 'Betaling:' },
    paymentValue: 'Creditcard, contactloos',
    capacityPro: '588 hoesjes',
    capacityGo: '315 hoesjes',
    faqs: [
      { question: 'Hoeveel ruimte heeft de machine nodig?', answer: 'De ArtiCase Pro is 130 x 243 x 88 cm (bxhxd). De ArtiCase Go is 85 x 92 x 201 cm. Beide hebben een gewoon stopcontact nodig.', category: 'partner' },
      { question: 'Wie vult de machine bij?', answer: 'Wij regelen het bijvullen van hoesjes en inkt. Afhankelijk van de locatie komen we wekelijks of tweewekelijks langs.', category: 'partner' },
      { question: 'Hoe verdien ik als locatiepartner?', answer: 'We werken met omzetdeling of een vaste maandvergoeding. De exacte voorwaarden hangen af van de locatie en het verwachte volume.', category: 'partner' },
      { question: 'Wat als de machine stuk gaat?', answer: 'TheArtiCase is verantwoordelijk voor onderhoud en reparaties. Bij een storing zijn we zo snel mogelijk ter plaatse.', category: 'partner' },
      { question: 'Kan ik de machine ook kopen?', answer: 'Ja, naast plaatsing bieden we ook koop en lease aan. Neem contact op voor de mogelijkheden.', category: 'partner' },
      { question: 'Welke locaties zijn geschikt?', answer: 'Locaties met veel passanten: winkelcentra, winkels, stations, luchthavens, pretparken, bioscopen, hotels. Minimaal een paar honderd bezoekers per dag is ideaal.', category: 'partner' },
    ],
    faqTitle: 'Veelgestelde Vragen voor Partners',
    ctaTitle: 'Interesse in een Partnerschap?',
    ctaDesc: 'Neem contact op en ontdek of jouw locatie geschikt is voor een TheArtiCase machine.',
    citationQ: 'Hoe word ik locatiepartner van TheArtiCase?',
    citationA: 'Als locatiepartner plaatst TheArtiCase een telefoonhoesje printer in uw winkelcentrum, winkel, station of pretpark. U investeert niets — TheArtiCase levert, installeert en onderhoudt de machine volledig. U ontvangt een vergoeding via omzetdeling of een vast maandbedrag.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/partner' }])} />
      <HeroSimple
        title={c.heroTitle}
        description={c.heroDesc}
        breadcrumbs={[{ label: c.breadcrumb }]}
        backgroundImage="/images/klanten/fotos/4.jpg"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.whyTitleA} <GradientText>{c.whyTitleB}</GradientText>?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{c.whyIntro}</p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.benefits.map((benefit, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <Card hover className="p-6 h-full">
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.typesTitleA} <GradientText>{c.typesTitleB}</GradientText>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-8">
            {c.partnerTypes.map((type, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-3xl h-[300px]">
                  <img width="1200" height="800" loading="lazy" src={type.image} alt={type.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-heading text-xl font-bold text-white mb-2">{type.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{type.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.stepsTitleA} <GradientText>{c.stepsTitleB}</GradientText>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.steps.map((item, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-purple-600 to-brand-pink-500 text-white flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.5} className="text-center mt-12">
            <Button href="/contact" size="lg">
              {c.ctaContact} <ArrowRightIcon size={18} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-brand-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">{c.machinesTitle}</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">{c.machinesSubtitle}</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="font-heading text-2xl font-bold mb-4">ArtiCase Pro</h3>
                <div className="space-y-3 text-white/80 text-sm">
                  <p><strong className="text-white">{c.specs.dimensions}</strong> 130 x 243 x 88 cm</p>
                  <p><strong className="text-white">{c.specs.weight}</strong> 330 kg</p>
                  <p><strong className="text-white">{c.specs.capacity}</strong> {c.capacityPro}</p>
                  <p><strong className="text-white">{c.specs.power}</strong> 450W (110-220V)</p>
                  <p><strong className="text-white">{c.specs.print}</strong> CMYK+ UV-LED, TPU/Silicone/PC</p>
                  <p><strong className="text-white">{c.specs.payment}</strong> {c.paymentValue}</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="font-heading text-2xl font-bold mb-4">ArtiCase Go</h3>
                <div className="space-y-3 text-white/80 text-sm">
                  <p><strong className="text-white">{c.specs.dimensions}</strong> 85 x 92 x 201 cm</p>
                  <p><strong className="text-white">{c.specs.weight}</strong> 250 kg</p>
                  <p><strong className="text-white">{c.specs.capacity}</strong> {c.capacityGo}</p>
                  <p><strong className="text-white">{c.specs.power}</strong> 450W (110-220V)</p>
                  <p><strong className="text-white">{c.specs.print}</strong> CMYK+ UV-LED, TPU/Silicone/PC</p>
                  <p><strong className="text-white">{c.specs.payment}</strong> {c.paymentValue}</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <FAQ faqs={c.faqs} title={c.faqTitle} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
