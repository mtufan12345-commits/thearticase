import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'

export default async function TechShowcase() {
  const t = await getTranslations('techShowcase')
  const highlights = t.raw('highlights') as { label: string; sublabel: string }[]
  return (
    <section className="relative bg-brand-purple-900 overflow-hidden">
      <FadeIn>
        <div className="relative w-full">
          <Image
            src="/images/uploads/machines.jpg"
            alt={t('imageAlt')}
            width={1920}
            height={800}
            className="w-full h-auto object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-purple-900 via-brand-purple-900/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-purple-900/60 via-transparent to-brand-purple-900/60" />
        </div>
      </FadeIn>

      <div className="relative -mt-24 sm:-mt-32 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 text-center">
              {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
            </h2>
            <p className="text-white/60 text-center text-sm sm:text-base mb-8 max-w-xl mx-auto">
              {t('subtitle')}
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {highlights.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-5 text-center hover:bg-white/15 transition-colors">
                  <p className="text-white font-semibold text-sm sm:text-base">{item.label}</p>
                  <p className="text-white/50 text-xs sm:text-sm mt-1">{item.sublabel}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
