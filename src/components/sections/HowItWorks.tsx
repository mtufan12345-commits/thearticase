import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'

export default async function HowItWorks() {
  const t = await getTranslations('howItWorks')
  const rawSteps = t.raw('steps') as { title: string; description: string }[]
  const steps = rawSteps.map((s, i) => ({ ...s, step: String(i + 1).padStart(2, '0') }))

  return (
    <section className="py-12 sm:py-16 lg:py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-purple-600 via-brand-pink-500 to-brand-purple-400" />

          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="text-center relative">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg border-2 border-brand-purple-100 mb-4 sm:mb-6 relative z-10">
                  <span className="font-heading text-lg sm:text-2xl font-bold gradient-text">{step.step}</span>
                </div>
                <h3 className="font-heading text-base sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
