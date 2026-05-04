import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import GradientText from '@/components/ui/GradientText'
import { CheckIcon, ArrowRightIcon } from '@/components/ui/Icons'
import type { PricingTier } from '@/lib/types'

interface PricingTableProps {
  tiers: PricingTier[]
  title?: string
  subtitle?: string
}

export default async function PricingTable({ tiers, title, subtitle }: PricingTableProps) {
  const t = await getTranslations('pricingTable')
  const resolvedTitle = title ?? t('defaultTitle')
  return (
    <section className="py-12 sm:py-16 lg:py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            <GradientText>{resolvedTitle}</GradientText>
          </h2>
          {subtitle && <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>}
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <Card className={`p-5 sm:p-8 h-full flex flex-col relative ${tier.popular ? 'ring-2 ring-brand-pink-500 shadow-xl' : ''}`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="pink">{t('popular')}</Badge>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    {tier.price !== null ? (
                      <>
                        <span className="font-heading text-4xl font-bold gradient-text">€{tier.price}</span>
                        <span className="text-gray-500 text-sm">/ {tier.unit}</span>
                      </>
                    ) : (
                      <span className="font-heading text-3xl font-bold gradient-text">{t('custom')}</span>
                    )}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <CheckIcon size={16} className="text-brand-pink-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button href="/contact" variant={tier.popular ? 'primary' : 'outline'} className="w-full justify-center">
                  {tier.cta} <ArrowRightIcon size={16} />
                </Button>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
