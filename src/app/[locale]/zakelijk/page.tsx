import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroZakelijk from '@/components/sections/HeroZakelijk'
import ComparisonTable from '@/components/sections/ComparisonTable'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import GradientText from '@/components/ui/GradientText'
import { BuildingIcon, TargetIcon, UsersIcon, ShieldCheckIcon, ArrowRightIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Business | B2B Phone Case Printer' : 'Zakelijk | B2B Telefoonhoesje Printer',
    description: isEn
      ? 'Buy, rent or lease a phone case printer for your business. Place a vending machine, or have us install a printer in your shop or mall.'
      : 'Telefoonhoesje printer kopen, huren of leasen voor bedrijven. Vending machine plaatsen, of laat ons een printer plaatsen in jouw winkel of winkelcentrum.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/zakelijk`,
      languages: {
        nl: 'https://thearticase.nl/nl/zakelijk',
        en: 'https://thearticase.nl/en/zakelijk',
        'x-default': 'https://thearticase.nl/nl/zakelijk',
      },
    },
  }
}

export default async function ZakelijkPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Business',
    uspsTitleA: 'B2B',
    uspsTitleB: 'Solutions',
    uspsIntro: 'Whether you want to rent, buy or have a machine placed — we have a solution.',
    usps: [
      { icon: BuildingIcon, title: 'Corporate Branding', description: 'Fully branded cases with your company logo, brand identity and campaign message.' },
      { icon: TargetIcon, title: 'Lead Generation', description: 'Capture leads via registration before guests design their case.' },
      { icon: UsersIcon, title: 'Team Building', description: 'A creative activity for team building, corporate outings and staff days.' },
      { icon: ShieldCheckIcon, title: 'Professional', description: 'A professional operator is always present. Invoice on company name, including VAT invoice.' },
    ],
    modelsTitleA: 'How Do You Want to',
    modelsTitleB: 'Partner',
    modelsIntro: 'Three ways to work with TheArtiCase. From one-off rental to a machine in your own venue.',
    businessModels: [
      { title: 'Rental for Events', description: 'We bring the machine and operator to your event. Everything included: cases, ink, transport and setup. You have nothing to arrange.', features: ['Operator included', 'Branded interface', 'All materials supplied', 'Across the Netherlands'], cta: 'Request Quote', href: '/verhuur' },
      { title: 'Buy or Lease a Machine', description: 'Buy an ArtiCase Pro or Go phone case printer, or lease one. Ideal for shops, entertainment companies and venues that want to offer cases permanently.', features: ['Full training', 'Technical support', 'Case and ink supply', 'Lease or buy'], cta: 'More Info', href: '/contact' },
      { title: 'Placement in Shops & Malls', description: 'We place a machine in your mall, shop or station. TheArtiCase handles it all: machine, supply, maintenance and accounting.', features: ['No investment needed', 'Revenue sharing or fixed fee', 'We handle maintenance', 'Extra visitor flow'], cta: 'Become a Partner', href: '/partner' },
    ],
    locationTitleA: 'A Machine in Your',
    locationTitleB: 'Shop or Mall',
    locationP1: 'TheArtiCase installs phone case printers in high-traffic locations. Shops, malls, train stations, theme parks — anywhere people pass by. Visitors design and print their own case on the spot, pay with card or contactless, and take it home straight away.',
    locationP2: 'As a location partner you do not need to invest in a machine. We supply, install and maintain everything. You benefit from extra visitor traffic and an attractive fee.',
    stats: [
      { value: '0', label: 'Investment needed' },
      { value: '24/7', label: 'Self-service' },
      { value: '588', label: 'Cases per refill' },
      { value: '2.5 min', label: 'Per case' },
    ],
    becomePartner: 'Become a Location Partner',
    imgAlt: 'TheArtiCase machine in a retail setting',
    galleryTitle: 'Business Projects',
    ctaTitle: 'Need a Business Quote?',
    ctaDesc: 'Get in touch for a tailored proposal for your company.',
    citationQ: 'What business solutions does TheArtiCase offer?',
    citationA: 'TheArtiCase offers three business models: rental of phone case printers for events, purchase or lease of your own machine, and placement in shops and malls with revenue sharing. All options are fully managed — TheArtiCase handles installation, maintenance and restocking.',
  } : {
    breadcrumb: 'Zakelijk',
    uspsTitleA: 'B2B',
    uspsTitleB: 'Oplossingen',
    uspsIntro: 'Of je nu een machine wilt huren, kopen of laten plaatsen — wij hebben een oplossing.',
    usps: [
      { icon: BuildingIcon, title: 'Corporate Branding', description: 'Volledig branded hoesjes met je bedrijfslogo, huisstijl en campagne-boodschap.' },
      { icon: TargetIcon, title: 'Lead Generatie', description: 'Verzamel leads via registratie voordat gasten hun hoesje maken.' },
      { icon: UsersIcon, title: 'Team Building', description: 'Creatieve activiteit voor teambuilding, bedrijfsuitjes en personeelsdagen.' },
      { icon: ShieldCheckIcon, title: 'Professioneel', description: 'Altijd een professionele operator aanwezig. Factuur op bedrijfsnaam, inclusief BTW-factuur.' },
    ],
    modelsTitleA: 'Hoe Wil Jij',
    modelsTitleB: 'Samenwerken',
    modelsIntro: 'Drie manieren om met TheArtiCase te werken. Van eenmalig huren tot een machine in je eigen zaak.',
    businessModels: [
      { title: 'Verhuur voor Evenementen', description: 'Wij komen met machine en operator naar jouw evenement. Alles is inbegrepen: hoesjes, inkt, transport en opbouw. Jij hoeft niks te regelen.', features: ['Operator inbegrepen', 'Branded interface', 'Alle materialen meegeleverd', 'Door heel Nederland'], cta: 'Offerte Aanvragen', href: '/verhuur' },
      { title: 'Koop of Lease een Machine', description: 'Koop een ArtiCase Pro of Go telefoonhoesje printer of neem er een op lease. Ideaal voor winkels, entertainmentbedrijven en locaties die structureel hoesjes willen aanbieden.', features: ['Volledige training', 'Technische ondersteuning', 'Voorraad hoesjes en inkt', 'Lease of koop mogelijk'], cta: 'Meer Informatie', href: '/contact' },
      { title: 'Plaatsing in Winkels & Malls', description: 'Wij plaatsen een machine in jouw winkelcentrum, winkel of station. TheArtiCase regelt alles: machine, voorraad, onderhoud en afrekening.', features: ['Geen investering nodig', 'Omzetdeling of vaste vergoeding', 'Wij regelen onderhoud', 'Extra bezoekersstroom'], cta: 'Partner Worden', href: '/partner' },
    ],
    locationTitleA: 'Een Machine in Jouw',
    locationTitleB: 'Winkel of Mall',
    locationP1: 'TheArtiCase plaatst telefoonhoesje printers op drukbezochte locaties. Winkels, winkelcentra, treinstations, pretparken — overal waar mensen langs komen. Bezoekers ontwerpen en printen hun eigen hoesje ter plekke, betalen met pin of creditcard, en nemen het direct mee.',
    locationP2: 'Als locatiepartner hoef je niet te investeren in een machine. Wij leveren, installeren en onderhouden alles. Jij profiteert van extra bezoekersverkeer en een aantrekkelijke vergoeding.',
    stats: [
      { value: '0', label: 'Investering nodig' },
      { value: '24/7', label: 'Zelfbediening' },
      { value: '588', label: 'Hoesjes per vulling' },
      { value: '2,5 min', label: 'Per hoesje' },
    ],
    becomePartner: 'Word Locatiepartner',
    imgAlt: 'TheArtiCase machine in een winkelomgeving',
    galleryTitle: 'Zakelijke Projecten',
    ctaTitle: 'Zakelijke Offerte Nodig?',
    ctaDesc: 'Neem contact op voor een voorstel op maat voor je bedrijf.',
    citationQ: 'Welke zakelijke oplossingen biedt TheArtiCase?',
    citationA: 'TheArtiCase biedt drie zakelijke modellen: verhuur van telefoonhoesje printers voor evenementen, koop of lease van een eigen machine, en plaatsing in winkels en winkelcentra met omzetdeling. Alle opties zijn volledig ontzorgd — TheArtiCase regelt installatie, onderhoud en bevoorrading.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/zakelijk' }])} />
      <HeroZakelijk />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.uspsTitleA} <GradientText>{c.uspsTitleB}</GradientText>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{c.uspsIntro}</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            {c.usps.map((usp, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card hover className="p-8 flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center">
                    <usp.icon size={28} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{usp.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{usp.description}</p>
                  </div>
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
              {c.modelsTitleA} <GradientText>{c.modelsTitleB}</GradientText>?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{c.modelsIntro}</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {c.businessModels.map((model, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <Card hover className="p-8 h-full flex flex-col">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center mb-5 font-heading font-bold text-lg">
                    {i + 1}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">{model.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{model.description}</p>
                  <ul className="space-y-2 mb-8 flex-grow">
                    {model.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-brand-purple-500 mt-0.5">&#10003;</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button href={model.href} className="w-full justify-center">
                    {model.cta} <ArrowRightIcon size={16} />
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {c.locationTitleA} <GradientText>{c.locationTitleB}</GradientText>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{c.locationP1}</p>
              <p className="text-gray-600 leading-relaxed mb-8">{c.locationP2}</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {c.stats.map((s, i) => (
                  <div key={i} className="bg-brand-purple-50 rounded-xl p-4 text-center">
                    <p className="font-heading font-bold text-2xl text-brand-purple-700">{s.value}</p>
                    <p className="text-sm text-gray-600">{s.label}</p>
                  </div>
                ))}
              </div>
              <Button href="/partner" size="lg">
                {c.becomePartner} <ArrowRightIcon size={18} />
              </Button>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img width="1200" height="800" loading="lazy" src="/images/klanten/fotos/5.jpg" alt={c.imgAlt} className="w-full h-auto object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <ComparisonTable />
      <Gallery title={c.galleryTitle} />
      <Testimonials filter="bedrijfsfeest" limit={4} />
      <CTASection title={c.ctaTitle} description={c.ctaDesc} />
      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
