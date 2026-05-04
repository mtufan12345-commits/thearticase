import { Metadata } from 'next'
import HeroSimple from '@/components/sections/HeroSimple'
import FAQ from '@/components/sections/FAQ'
import FadeIn from '@/components/ui/FadeIn'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import GradientText from '@/components/ui/GradientText'
import { SmartphoneIcon, PaletteIcon, TruckIcon, ShieldCheckIcon, CheckIcon, ArrowRightIcon, SparklesIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import CitationBlock from '@/components/seo/CitationBlock'
import { breadcrumbSchema, productSchema } from '@/lib/schema'
import { webshopPricing } from '@/lib/pricing'
import { getFaqsByCategory } from '@/lib/i18n-data'
import PhoneModelSelector from '@/components/webshop/PhoneModelSelector'
import PaymentMethods from '@/components/webshop/PaymentMethods'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Order a Custom Phone Case | Webshop' : 'Custom Telefoonhoesje Bestellen | Webshop',
    description: isEn
      ? 'Design and order your own custom phone case online. Upload your photo, pick your model and receive it within 3 working days. From €19.95.'
      : 'Ontwerp en bestel je eigen custom telefoonhoesje online. Upload je foto, kies je model en ontvang binnen 3 werkdagen. Vanaf €19,95.',
    alternates: {
      canonical: `https://thearticase.nl/${locale}/webshop`,
      languages: {
        nl: 'https://thearticase.nl/nl/webshop',
        en: 'https://thearticase.nl/en/webshop',
        'x-default': 'https://thearticase.nl/nl/webshop',
      },
    },
  }
}

export default async function WebshopPage({ params }: Props) {
  const { locale } = await params
  const isEn = locale === 'en'

  const c = isEn ? {
    breadcrumb: 'Webshop',
    heroTitle: 'Design Your Own',
    heroHighlight: 'Phone Case',
    heroDesc: 'Upload your photo, pick your model and receive your custom case within 3 working days. From €19.95.',
    steps: [
      { icon: SmartphoneIcon, title: 'Pick Your Model', description: 'Select your phone brand and model' },
      { icon: PaletteIcon, title: 'Design', description: 'Upload your photo or choose a template' },
      { icon: SparklesIcon, title: 'Pay', description: 'Pay securely with iDEAL, PayPal or credit card' },
      { icon: TruckIcon, title: 'Receive', description: 'Delivered to your door within 3 working days' },
    ],
    phoneTitle: 'Choose Your',
    phoneHighlight: 'Phone',
    phoneSub: 'Select your phone brand and model to get started',
    caseTypeTitleA: 'Pick Your',
    caseTypeTitleB: 'Case Type',
    tiers: [
      { name: 'Flexible TPU Case', price: webshopPricing.standard.price, image: '/images/klanten/fotos/6.jpg', features: ['Flexible TPU material', 'Soft and lightweight', 'Sharp UV print', 'All phone models'] },
      { name: 'MagSafe Premium Case', price: webshopPricing.premium.price, image: '/images/klanten/fotos/7.jpg', features: ['MagSafe compatible', 'Wireless charging', 'Robust protection', 'Premium finish', 'All phone models'], popular: true },
    ],
    popular: 'Popular',
    designCTA: 'Design',
    threeDTitle: '3D Print',
    threeDDesc: 'Add extra depth to your case with a 3D effect print',
    perCase: 'per case',
    shippingNote1: 'Free shipping on orders above €',
    shippingNote2: '. Otherwise €',
    shippingNote3: ' shipping cost.',
    yourDesignA: 'Your Design,',
    yourDesignB: 'Our Quality',
    yourDesignP: 'Every case is printed with professional UV-LED technology. Photorealistic colours, sharp detail and a durable finish that does not fade or peel.',
    yourDesignBullets: ['UV-LED print technology', 'Scratch-resistant finish', 'Vivid, long-lasting colours', '150+ phone models'],
    showcaseImgAlt: 'Custom phone case with unique design',
    trust: [
      { icon: ShieldCheckIcon, text: 'Secure Payment' },
      { icon: TruckIcon, text: '3-Day Delivery' },
      { icon: SmartphoneIcon, text: '150+ Models' },
      { icon: SparklesIcon, text: 'Premium Quality' },
    ],
    citationQ: 'Can I order a custom phone case online?',
    citationA: 'Yes. Via the TheArtiCase webshop you upload a photo or design, pick your phone model, and we print and ship the case. Prices start at €19.95. Shipping takes 3 working days and is free on orders above €25. We support 150+ phone models.',
    faqTitle: 'Questions About Ordering',
  } : {
    breadcrumb: 'Webshop',
    heroTitle: 'Ontwerp Je Eigen',
    heroHighlight: 'Telefoonhoesje',
    heroDesc: 'Upload je foto, kies je model en ontvang je custom hoesje binnen 3 werkdagen. Vanaf €19,95.',
    steps: [
      { icon: SmartphoneIcon, title: 'Kies Je Model', description: 'Selecteer je telefoonmerk en model' },
      { icon: PaletteIcon, title: 'Ontwerp', description: 'Upload je foto of kies een template' },
      { icon: SparklesIcon, title: 'Betaal', description: 'Reken veilig af met iDEAL, PayPal of creditcard' },
      { icon: TruckIcon, title: 'Ontvang', description: 'Binnen 3 werkdagen thuisbezorgd' },
    ],
    phoneTitle: 'Kies Je',
    phoneHighlight: 'Telefoon',
    phoneSub: 'Selecteer je telefoonmerk en model om te starten',
    caseTypeTitleA: 'Kies Je',
    caseTypeTitleB: 'Hoesje Type',
    tiers: [
      { name: webshopPricing.standard.label, price: webshopPricing.standard.price, image: '/images/klanten/fotos/6.jpg', features: ['Flexibel TPU materiaal', 'Zacht en lichtgewicht', 'Scherpe UV-print', 'Alle telefoonmodellen'] },
      { name: webshopPricing.premium.label, price: webshopPricing.premium.price, image: '/images/klanten/fotos/7.jpg', features: ['MagSafe-compatibel', 'Draadloos opladen', 'Stevige bescherming', 'Premium afwerking', 'Alle telefoonmodellen'], popular: true },
    ],
    popular: 'Populair',
    designCTA: 'Ontwerpen',
    threeDTitle: '3D Print',
    threeDDesc: 'Geef je hoesje extra diepte met een 3D-effect print',
    perCase: 'per hoesje',
    shippingNote1: 'Gratis verzending bij bestellingen boven €',
    shippingNote2: '. Anders €',
    shippingNote3: ' verzendkosten.',
    yourDesignA: 'Jouw Design,',
    yourDesignB: 'Onze Kwaliteit',
    yourDesignP: 'Elk hoesje wordt geprint met professionele UV-LED technologie. Fotorealistische kleuren, scherpe details en een duurzame afwerking die niet vervaagt of loslaat.',
    yourDesignBullets: ['UV-LED printtechnologie', 'Krasbestendige afwerking', 'Levendige, duurzame kleuren', '150+ telefoonmodellen'],
    showcaseImgAlt: 'Custom telefoonhoesje met uniek design',
    trust: [
      { icon: ShieldCheckIcon, text: 'Veilig Betalen' },
      { icon: TruckIcon, text: '3 Werkdagen Levering' },
      { icon: SmartphoneIcon, text: '150+ Modellen' },
      { icon: SparklesIcon, text: 'Premium Kwaliteit' },
    ],
    citationQ: 'Kan ik online een custom telefoonhoesje bestellen?',
    citationA: 'Ja. Via de webshop van TheArtiCase upload je een eigen foto of design, kies je je telefoonmodel, en bestellen we het hoesje voor je. Prijzen beginnen bij €19,95. Verzending duurt 3 werkdagen, en is gratis bij bestellingen boven €25. We ondersteunen 150+ telefoonmodellen.',
    faqTitle: 'Vragen over Bestellen',
  }

  return (
    <>
      <StructuredData data={[
        breadcrumbSchema([{ name: c.breadcrumb, url: '/webshop' }]),
        productSchema(isEn ? 'Custom Phone Case' : 'Custom Telefoonhoesje', isEn ? 'Design your own personalised phone case with a photo or design.' : 'Ontwerp je eigen gepersonaliseerde telefoonhoesje met foto of design.', 19.95),
      ]} />
      <HeroSimple
        title={c.heroTitle}
        highlight={c.heroHighlight}
        description={c.heroDesc}
        breadcrumbs={[{ label: c.breadcrumb }]}
        backgroundImage="/images/klanten/fotos/8.jpg"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {c.steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-purple-100 text-brand-purple-600 mb-4">
                    <step.icon size={28} />
                  </div>
                  <h3 className="font-heading font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.phoneTitle} <GradientText>{c.phoneHighlight}</GradientText>
            </h2>
            <p className="text-gray-600">{c.phoneSub}</p>
          </FadeIn>
          <PhoneModelSelector />
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {c.caseTypeTitleA} <GradientText>{c.caseTypeTitleB}</GradientText>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {c.tiers.map((tier, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="group relative overflow-hidden rounded-3xl h-full min-h-[420px] cursor-pointer">
                  <div className="absolute inset-0 transition-transform duration-600 ease-out group-hover:scale-[1.08]">
                    <img width="1200" height="800" src={tier.image} alt={tier.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10 group-hover:from-black/95 group-hover:via-black/60 transition-all duration-500" />
                  {tier.popular && (
                    <div className="absolute top-5 right-5">
                      <Badge variant="pink">{c.popular}</Badge>
                    </div>
                  )}
                  <div className="relative z-10 h-full flex flex-col justify-end p-7 sm:p-8">
                    <div className="mb-3">
                      <span className="font-heading text-4xl font-bold text-white">
                        €{tier.price.toFixed(2).replace('.', isEn ? '.' : ',')}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white mb-4">{tier.name}</h3>
                    <ul className="space-y-2 mb-6">
                      {tier.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <CheckIcon size={14} className="text-brand-pink-400 flex-shrink-0" />
                          <span className="text-sm text-white/85">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Button href="/webshop/ontwerp" variant="primary" className="w-full justify-center">
                      {c.designCTA} <ArrowRightIcon size={16} />
                    </Button>
                  </div>
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-purple-500 to-brand-pink-500 w-0 group-hover:w-full transition-all duration-400 ease-out" />
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="max-w-4xl mx-auto mt-8 bg-gradient-to-r from-brand-purple-50 to-brand-pink-50 rounded-2xl p-6 border border-brand-purple-100">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-purple-600 to-brand-pink-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    3D
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-gray-900">{c.threeDTitle}</h3>
                    <p className="text-sm text-gray-600">{c.threeDDesc}</p>
                  </div>
                </div>
                <div className="text-center sm:text-right">
                  <span className="font-heading text-xl font-bold gradient-text">+ €2{isEn ? '.' : ','}95</span>
                  <p className="text-xs text-gray-500">{c.perCase}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <p className="text-center text-sm text-gray-500 mt-6">
            {c.shippingNote1}{webshopPricing.shipping.freeAbove}{c.shippingNote2}{webshopPricing.shipping.price.toFixed(2).replace('.', isEn ? '.' : ',')}{c.shippingNote3}
          </p>
        </div>
      </section>

      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <FadeIn>
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img width="1200" height="800" src="/images/cases/custom-case-1.webp" alt={c.showcaseImgAlt} className="w-full h-full object-cover" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
                {c.yourDesignA} <GradientText>{c.yourDesignB}</GradientText>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{c.yourDesignP}</p>
              <div className="space-y-3">
                {c.yourDesignBullets.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckIcon size={16} className="text-brand-pink-500" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-12">
            {c.trust.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div>
                  <item.icon size={32} className="text-brand-purple-600 mx-auto mb-3" />
                  <p className="font-medium text-gray-900 text-sm">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.4}>
            <div className="flex justify-center">
              <PaymentMethods size="md" showLabel />
            </div>
          </FadeIn>
        </div>
      </section>

      <CitationBlock question={c.citationQ} answer={c.citationA} />
      <FAQ faqs={getFaqsByCategory(locale, 'pricing')} title={c.faqTitle} />
    </>
  )
}
