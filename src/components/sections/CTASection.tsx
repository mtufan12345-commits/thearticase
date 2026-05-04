import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Button from '@/components/ui/Button'
import { ArrowRightIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { SITE_CONFIG } from '@/lib/constants'

interface CTASectionProps {
  title?: string
  description?: string
  ctaText?: string
  ctaHref?: string
  showWhatsApp?: boolean
}

export default async function CTASection({
  title,
  description,
  ctaText,
  ctaHref = '/contact',
  showWhatsApp = true,
}: CTASectionProps) {
  const t = await getTranslations('ctaSection')
  const resolvedTitle = title ?? t('defaultTitle')
  const resolvedDescription = description ?? t('defaultDescription')
  const resolvedCta = ctaText ?? t('defaultCta')

  return (
    <section className="py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <img width="1200" height="800" src="/images/hero/hero-event.webp" alt={t('heroAlt')} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-purple-900/90 via-brand-purple-900/80 to-brand-pink-600/70" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">{resolvedTitle}</h2>
          <p className="text-base sm:text-lg text-white/80 mb-8 sm:mb-10 max-w-2xl mx-auto">{resolvedDescription}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={ctaHref} size="lg" className="bg-white text-brand-purple-900 hover:bg-gray-100 shadow-xl">
              {resolvedCta} <ArrowRightIcon size={18} />
            </Button>
            {showWhatsApp && (
              <Button href={SITE_CONFIG.whatsapp} variant="whatsapp" size="lg">
                <WhatsAppIcon size={18} /> {t('whatsappCta')}
              </Button>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
