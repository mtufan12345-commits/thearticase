import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import FadeIn from '@/components/ui/FadeIn'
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
    title: isEn ? 'Brochure | TheArtiCase Concept & Specifications' : 'Brochure | TheArtiCase Concept & Specificaties',
    description: isEn
      ? 'Download the TheArtiCase brochure. All information about our phone case printer concept, machine specifications and partner options.'
      : 'Download de TheArtiCase brochure. Alle informatie over ons telefoonhoesje printer concept, machine specificaties en partnermogelijkheden.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/brochure`,
      languages: {
        nl: 'https://thearticase.nl/nl/brochure',
        en: 'https://thearticase.nl/en/brochure',
        'x-default': 'https://thearticase.nl/nl/brochure',
      },
    },
  }
}

export default async function BrochurePage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Brochure',
    heroTitle: 'Brochure',
    heroDesc: 'Download our brochure with all the information about the TheArtiCase concept, machine specifications and partner options.',
    downloadTitleA: 'Download the',
    downloadTitleB: 'Brochure',
    downloadIntro: 'Everything you need to know about TheArtiCase in one document. Available in Dutch and English.',
    nlTitle: 'Dutch Brochure',
    nlDesc: 'Concept, specifications, benefits and partner options.',
    enTitle: 'English Brochure',
    enDesc: 'Concept, specifications, benefits and partner options.',
    downloadBtn: 'Download PDF',
    aboutP: 'TheArtiCase is the first and only provider of phone case printers in the Netherlands. We rent out our machines for events, trade shows, festivals and corporate activations across the country. Our brochure contains all the technical specifications of the ArtiCase Pro and ArtiCase Go, including print capacity, available cases and material options. You will also find information on partnership options, revenue models and references from previous clients. Whether you are an event agency, venue owner or marketing manager: this brochure gives you all the information you need to make an informed decision.',
    contentTitle: "What's in the brochure?",
    pages: [
      { label: 'Page 1', title: 'Concept Overview', desc: 'What TheArtiCase is, our key stats and why we are first in the Netherlands.' },
      { label: 'Page 2', title: 'Business Value', desc: '7 benefits for your location: revenue, engagement, managed service, branding and exclusivity.' },
      { label: 'Page 3', title: 'Machine Specifications', desc: 'ArtiCase Pro & Go: dimensions, capacity, print technology and extra options.' },
      { label: 'Page 4', title: 'Partnership & Contact', desc: 'How it works in 4 steps, available materials and direct contact details.' },
    ],
    preferTalk: 'Prefer to talk directly?',
    contactBtn: 'Get in Touch',
    citationQ: 'Where can I find more information about TheArtiCase?',
    citationA: 'Download the TheArtiCase brochure in Dutch or English. The brochure contains all the information about the concept, machine specifications, benefits for location partners and contact details. Available as a PDF at thearticase.nl/brochure.',
  } : {
    breadcrumb: 'Brochure',
    heroTitle: 'Brochure',
    heroDesc: 'Download onze brochure met alle informatie over het TheArtiCase concept, machine specificaties en partnermogelijkheden.',
    downloadTitleA: 'Download de',
    downloadTitleB: 'Brochure',
    downloadIntro: 'Alles wat u moet weten over TheArtiCase in één document. Beschikbaar in het Nederlands en Engels.',
    nlTitle: 'Nederlandse Brochure',
    nlDesc: 'Concept, specificaties, voordelen en partnermogelijkheden.',
    enTitle: 'English Brochure',
    enDesc: 'Concept, specifications, benefits and partnership options.',
    downloadBtn: 'Download PDF',
    aboutP: 'TheArtiCase is de eerste en enige aanbieder van telefoonhoesje printers in Nederland. Wij verhuren onze machines voor evenementen, beurzen, festivals en zakelijke activaties door het hele land. Onze brochure bevat alle technische specificaties van de ArtiCase Pro en ArtiCase Go, inclusief printcapaciteit, beschikbare hoesjes en materiaalopties. Daarnaast vindt u informatie over partnershipmogelijkheden, verdienmodellen en referenties van eerdere klanten. Of u nu een eventbureau, locatie-eigenaar of marketingmanager bent: deze brochure geeft u alle informatie die u nodig heeft om een weloverwogen beslissing te nemen.',
    contentTitle: 'Wat staat er in de brochure?',
    pages: [
      { label: 'Pagina 1', title: 'Concept Overzicht', desc: 'Wat TheArtiCase is, onze kernstatistieken en waarom wij de eerste zijn in Nederland.' },
      { label: 'Pagina 2', title: 'Business Value', desc: '7 voordelen voor uw locatie: omzet, engagement, ontzorging, branding en exclusiviteit.' },
      { label: 'Pagina 3', title: 'Machine Specificaties', desc: 'ArtiCase Pro & Go: afmetingen, capaciteit, printtechnologie en extra mogelijkheden.' },
      { label: 'Pagina 4', title: 'Partnerschap & Contact', desc: 'Hoe het werkt in 4 stappen, beschikbare materialen en directe contactgegevens.' },
    ],
    preferTalk: 'Liever direct in gesprek?',
    contactBtn: 'Neem Contact Op',
    citationQ: 'Waar vind ik meer informatie over TheArtiCase?',
    citationA: 'Download de TheArtiCase brochure in het Nederlands of Engels. De brochure bevat alle informatie over het concept, machine specificaties, voordelen voor locatiepartners en contactgegevens. Beschikbaar als PDF op thearticase.nl/brochure.',
  }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: c.breadcrumb, url: '/brochure' }])} />
      <HeroSimple
        title={c.heroTitle}
        description={c.heroDesc}
        breadcrumbs={[{ label: c.breadcrumb }]}
        backgroundImage="/images/klanten/fotos/5.jpg"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.downloadTitleA} <GradientText>{c.downloadTitleB}</GradientText>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{c.downloadIntro}</p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 text-center hover:border-brand-purple-300 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">NL</div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{c.nlTitle}</h3>
                <p className="text-gray-500 text-sm mb-6">{c.nlDesc}</p>
                <a href="/TheArtiCase_Brochure_NL.pdf" download="TheArtiCase_Brochure_NL.pdf" className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-purple-600 to-brand-pink-500 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-shadow">
                  {c.downloadBtn} <ArrowRightIcon size={16} />
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 text-center hover:border-brand-purple-300 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">EN</div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{c.enTitle}</h3>
                <p className="text-gray-500 text-sm mb-6">{c.enDesc}</p>
                <a href="/TheArtiCase_Brochure_EN.pdf" download="TheArtiCase_Brochure_EN.pdf" className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-purple-600 to-brand-pink-500 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-shadow">
                  {c.downloadBtn} <ArrowRightIcon size={16} />
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} className="mt-12">
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <p className="text-gray-600 leading-relaxed">{c.aboutP}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{c.contentTitle}</h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {c.pages.map((pg, i) => (
              <FadeIn key={i} delay={0.1 + i * 0.05}>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="font-heading font-bold text-brand-purple-600 text-sm mb-2">{pg.label}</div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">{pg.title}</h3>
                  <p className="text-gray-500 text-sm">{pg.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="text-center mt-12">
            <p className="text-gray-500 text-sm mb-4">{c.preferTalk}</p>
            <Button href="/contact" size="lg">
              {c.contactBtn} <ArrowRightIcon size={18} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <CitationBlock question={c.citationQ} answer={c.citationA} />
    </>
  )
}
