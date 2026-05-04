import { getLocale, getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import SlideIn from '@/components/ui/SlideIn'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { CheckIcon, ArrowRightIcon, SmartphoneIcon } from '@/components/ui/Icons'
import type { Machine } from '@/lib/types'

interface MachineShowcaseProps {
  machine: Machine
  reversed?: boolean
  showSpecs?: boolean
}

export default async function MachineShowcase({ machine, reversed, showSpecs = true }: MachineShowcaseProps) {
  const locale = await getLocale()
  const tCommon = await getTranslations('common')
  const specsHeading = locale === 'en' ? 'Specifications' : 'Specificaties'
  const imageComing = locale === 'en' ? 'Image coming' : 'Afbeelding volgt'
  const badgeText = machine.price.from
    ? `${tCommon('from')} €${machine.price.from} ${machine.price.unit}`
    : ''
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}>
          <div className={reversed ? 'lg:order-2' : ''}>
            <FadeIn>
              <Badge variant="pink" className="mb-4">{badgeText}</Badge>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{machine.name}</h2>
              <p className="text-brand-purple-600 font-medium mb-4">{machine.tagline}</p>
              <p className="text-gray-600 leading-relaxed mb-8">{machine.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {machine.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckIcon size={18} className="text-brand-pink-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {showSpecs && (
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="font-heading font-semibold text-gray-900 mb-4">{specsHeading}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {machine.specs.map((spec, i) => (
                      <div key={i}>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">{spec.label}</p>
                        <p className="text-sm font-medium text-gray-900">{spec.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button href={`/${locale}/contact`} size="lg">
                {tCommon('requestQuote')} <ArrowRightIcon size={18} />
              </Button>
            </FadeIn>
          </div>

          <div className={reversed ? 'lg:order-1' : ''}>
            <SlideIn direction={reversed ? 'left' : 'right'} delay={0.2}>
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-brand-purple-100 to-brand-pink-100">
                {machine.image ? (
                  <img width="1200" height="800" src={machine.image} alt={machine.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-brand-purple-300">
                      <SmartphoneIcon size={80} className="mx-auto mb-4" />
                      <p className="text-sm font-medium">{imageComing}</p>
                    </div>
                  </div>
                )}
              </div>
            </SlideIn>
          </div>
        </div>
      </div>
    </section>
  )
}
