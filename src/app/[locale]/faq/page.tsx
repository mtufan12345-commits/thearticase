import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import FadeIn from '@/components/ui/FadeIn'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getFaqs } from '@/lib/i18n-data'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.faq' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `https://thearticase.nl/${locale}/faq`,
      languages: { nl: 'https://thearticase.nl/nl/faq', en: 'https://thearticase.nl/en/faq', 'x-default': 'https://thearticase.nl/nl/faq' },
    },
  }
}

export default async function FAQPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const faqs = getFaqs(locale)

  const copy = isEn
    ? {
        heroTitle: 'Frequently',
        heroHighlight: 'Asked',
        heroDesc: 'Answers to the most common questions about TheArtiCase.',
        breadcrumb: 'FAQ',
        intro:
          'Below you will find answers to the most common questions about our phone case printers, rental options and the printing process. From supported phone models and case types to lead times and pricing. Your question not listed? Get in touch via phone, WhatsApp or the contact form.',
        faqSectionTitle: 'All Questions & Answers',
        ctaTitle: 'Question not answered?',
        ctaDesc: 'Get in touch via WhatsApp, phone or the contact form.',
        citationQ: 'What does it cost to rent a phone case printer?',
        citationA:
          'TheArtiCase rents phone case printers from €395 per half day. The price includes machine, operator, cases, ink, transport and setup. Contact us for a custom quote at info@thearticase.nl or call 06 5885 6578.',
      }
    : {
        heroTitle: 'Veelgestelde',
        heroHighlight: 'Vragen',
        heroDesc: 'Vind antwoord op de meest gestelde vragen over TheArtiCase.',
        breadcrumb: 'FAQ',
        intro:
          'Hieronder vindt u antwoorden op de meest gestelde vragen over onze telefoonhoesje printers, verhuurmogelijkheden en het printproces. Van beschikbare telefoonmodellen en hoesjestypen tot levertijden en prijsindicaties: we hebben de belangrijkste informatie voor u op een rij gezet. Staat uw vraag er niet bij? Neem dan gerust contact met ons op via telefoon, WhatsApp of het contactformulier.',
        faqSectionTitle: 'Alle Vragen & Antwoorden',
        ctaTitle: 'Vraag niet beantwoord?',
        ctaDesc: 'Neem contact met ons op via WhatsApp, telefoon of het contactformulier.',
        citationQ: 'Wat kost het om een telefoonhoesje printer te huren?',
        citationA:
          'TheArtiCase verhuurt telefoonhoesje printers vanaf €395 per dagdeel. De prijs is inclusief machine, operator, hoesjes, inkt, transport en opbouw. Neem contact op voor een offerte op maat via info@thearticase.nl of bel 06 5885 6578.',
      }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: copy.breadcrumb, url: '/faq' }])} />
      <HeroSimple
        title={copy.heroTitle}
        highlight={copy.heroHighlight}
        description={copy.heroDesc}
        breadcrumbs={[{ label: copy.breadcrumb }]}
        backgroundImage="/images/klanten/fotos/6.jpg"
      />
      <section className="pt-12 sm:pt-16 pb-0 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-gray-600 leading-relaxed text-center">{copy.intro}</p>
          </FadeIn>
        </div>
      </section>
      <FAQ faqs={faqs} title={copy.faqSectionTitle} />
      <CTASection title={copy.ctaTitle} description={copy.ctaDesc} />
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
    </>
  )
}
