import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import SlideIn from '@/components/ui/SlideIn'
import Button from '@/components/ui/Button'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { ArrowRightIcon, SmartphoneIcon } from '@/components/ui/Icons'

interface HeroSplitProps {
  title: string
  highlight?: string
  description: string
  breadcrumbs: { label: string; href?: string }[]
  ctaText?: string
  ctaHref?: string
  imageSrc?: string
  imageAlt?: string
}

export default async function HeroSplit({ title, highlight, description, breadcrumbs, ctaText, ctaHref = '/contact', imageSrc, imageAlt }: HeroSplitProps) {
  const t = await getTranslations('heroSplit')
  const resolvedCta = ctaText ?? t('defaultCta')
  return (
    <section className="relative bg-hero-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          <FadeIn>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {title}
              {highlight && <><br /><span className="text-brand-pink-400">{highlight}</span></>}
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href={ctaHref} size="lg">
                {resolvedCta} <ArrowRightIcon size={18} />
              </Button>
            </div>
          </FadeIn>
          <SlideIn direction="right" delay={0.3}>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20">
              {imageSrc ? (
                <img width="1200" height="800" src={imageSrc} alt={imageAlt || ''} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white/40">
                    <SmartphoneIcon size={64} className="mx-auto mb-4" />
                    <p className="text-sm">{t('imageFallback')}</p>
                  </div>
                </div>
              )}
            </div>
          </SlideIn>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
