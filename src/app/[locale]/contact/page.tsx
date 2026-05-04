import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import OfferteForm from '@/components/forms/OfferteForm'
import { SITE_CONFIG } from '@/lib/constants'
import { PhoneIcon, MailIcon, WhatsAppIcon, MapPinIcon, ClockIcon } from '@/components/ui/Icons'
import Card from '@/components/ui/Card'
import FadeIn from '@/components/ui/FadeIn'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.contact' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `https://thearticase.nl/${locale}/contact`,
      languages: { nl: 'https://thearticase.nl/nl/contact', en: 'https://thearticase.nl/en/contact', 'x-default': 'https://thearticase.nl/nl/contact' },
    },
  }
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'
  const copy = isEn
    ? {
        heroTitle: 'Get In',
        heroHighlight: 'Touch',
        heroDesc: 'Request a no-obligation quote or ask us anything. We reply within 24 hours.',
        breadcrumb: 'Contact',
        quoteHeading: 'Request a Quote',
        quoteSub: 'Fill in the form and receive a tailored quote within 24 hours.',
        directHeading: 'Direct Contact',
        callLabel: 'Call us',
        waSub: 'Usually reply within 5 min',
        emailLabel: 'Email',
        availabilityLabel: 'Opening hours',
        availability1: 'Mon – Fri: 09:00 – 18:00',
        availability2: 'Sat: by appointment',
        addressLabel: 'Address',
        serviceArea: 'Service area: all of the Netherlands',
        expectHeading: 'What to expect',
        expectBody:
          'After your request you will hear back from our team within 24 hours. We take the time to discuss your wishes and put together a proposal that fits your event or venue. TheArtiCase works across the entire Netherlands — from Groningen to Maastricht. Whether it is a small company party or a festival with thousands of visitors, we are happy to think along with you. Still on the fence? Call or WhatsApp us for no-obligation advice.',
        citationQ: 'How can I reach TheArtiCase?',
        citationA:
          'TheArtiCase is reachable by phone at 06 5885 6578 (Mon–Fri 09:00–18:00), by email at info@thearticase.nl or via WhatsApp. The company is based at Hoogeveenlaan 6 in The Hague and operates across the Netherlands.',
      }
    : {
        heroTitle: 'Neem Contact',
        heroHighlight: 'Op',
        heroDesc: 'Vraag een vrijblijvende offerte aan of stel je vraag. We reageren binnen 24 uur.',
        breadcrumb: 'Contact',
        quoteHeading: 'Offerte Aanvragen',
        quoteSub: 'Vul het formulier in en ontvang binnen 24 uur een offerte op maat.',
        directHeading: 'Direct Contact',
        callLabel: 'Bel Ons',
        waSub: 'Meestal antwoord binnen 5 min',
        emailLabel: 'E-mail',
        availabilityLabel: 'Bereikbaar',
        availability1: 'Ma - Vr: 09:00 - 18:00',
        availability2: 'Za: Op afspraak',
        addressLabel: 'Adres',
        serviceArea: 'Werkgebied: heel Nederland',
        expectHeading: 'Wat kunt u verwachten?',
        expectBody:
          'Na uw aanvraag ontvangt u binnen 24 uur een reactie van ons team. Wij nemen de tijd om uw wensen te bespreken en stellen een passend voorstel samen, afgestemd op uw evenement of locatie. TheArtiCase is actief door heel Nederland en levert overal, van Groningen tot Maastricht. Of het nu gaat om een klein bedrijfsfeest of een groot festival met duizenden bezoekers: wij denken graag met u mee over de beste opzet. Twijfelt u nog? Bel of app ons gerust voor een vrijblijvend adviesgesprek.',
        citationQ: 'Hoe kan ik TheArtiCase bereiken?',
        citationA:
          'TheArtiCase is bereikbaar via telefoon op 06 5885 6578 (ma-vr 09:00-18:00), per email op info@thearticase.nl, of via WhatsApp. Het bedrijf is gevestigd aan de Hoogeveenlaan 6 in Den Haag en levert door heel Nederland.',
      }

  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: copy.breadcrumb, url: '/contact' }])} />
      <HeroSimple
        title={copy.heroTitle}
        highlight={copy.heroHighlight}
        description={copy.heroDesc}
        breadcrumbs={[{ label: copy.breadcrumb }]}
        backgroundImage="/images/klanten/fotos/5.jpg"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">{copy.quoteHeading}</h2>
                <p className="text-gray-600 mb-8">{copy.quoteSub}</p>
                <Card className="p-8">
                  <OfferteForm />
                </Card>
              </FadeIn>
            </div>

            <div>
              <FadeIn delay={0.2}>
                <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">{copy.directHeading}</h2>
                <div className="space-y-6">
                  <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center group-hover:bg-brand-purple-600 group-hover:text-white transition-colors">
                      <PhoneIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{copy.callLabel}</p>
                      <p className="text-gray-600 text-sm">{SITE_CONFIG.phoneDisplay}</p>
                    </div>
                  </a>

                  <a href={SITE_CONFIG.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                      <WhatsAppIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">WhatsApp</p>
                      <p className="text-gray-600 text-sm">{copy.waSub}</p>
                    </div>
                  </a>

                  <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-pink-100 text-brand-pink-500 flex items-center justify-center group-hover:bg-brand-pink-500 group-hover:text-white transition-colors">
                      <MailIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{copy.emailLabel}</p>
                      <p className="text-gray-600 text-sm">{SITE_CONFIG.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center">
                      <ClockIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{copy.availabilityLabel}</p>
                      <p className="text-gray-600 text-sm">{copy.availability1}</p>
                      <p className="text-gray-600 text-sm">{copy.availability2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center">
                      <MapPinIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{copy.addressLabel}</p>
                      <p className="text-gray-600 text-sm">{SITE_CONFIG.address.street}</p>
                      <p className="text-gray-600 text-sm">{SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}</p>
                      <p className="text-gray-400 text-xs mt-1">{copy.serviceArea}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">{copy.expectHeading}</h2>
              <p className="text-gray-600 leading-relaxed">{copy.expectBody}</p>
            </div>
          </FadeIn>
        </div>
      </section>
      <CitationBlock question={copy.citationQ} answer={copy.citationA} />
    </>
  )
}
