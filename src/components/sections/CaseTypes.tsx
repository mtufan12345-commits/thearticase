import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import Button from '@/components/ui/Button'

interface CaseTypeEntry { name: string; description: string; features: string[] }

export default async function CaseTypes() {
  const t = await getTranslations('caseTypes')
  const caseTypes = t.raw('types') as CaseTypeEntry[]

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <FadeIn className="order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-sm lg:max-w-none">
              <Image
                src="/images/uploads/case_types.png"
                alt={t('imageAlt')}
                width={540}
                height={960}
                className="w-full h-auto"
                priority={false}
              />
            </div>
          </FadeIn>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <FadeIn>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                {t('subtitle')}
              </p>
            </FadeIn>

            <div className="space-y-6">
              {caseTypes.map((caseType, i) => (
                <FadeIn key={i} delay={i * 0.15}>
                  <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple-600 to-brand-pink-500 flex items-center justify-center text-white font-bold text-lg">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">
                          {caseType.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">{caseType.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {caseType.features.map((feature, j) => (
                            <span
                              key={j}
                              className="inline-flex items-center text-xs font-medium bg-brand-purple-50 text-brand-purple-700 px-2.5 py-1 rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.5}>
              <div className="mt-8">
                <Button href="/webshop" variant="primary" size="lg">
                  {t('cta')}
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
