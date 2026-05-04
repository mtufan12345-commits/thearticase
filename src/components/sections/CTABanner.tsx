import { getTranslations } from 'next-intl/server'
import Button from '@/components/ui/Button'
import { ArrowRightIcon } from '@/components/ui/Icons'

interface CTABannerProps {
  text: string
  ctaText?: string
  ctaHref?: string
}

export default async function CTABanner({ text, ctaText, ctaHref = '/contact' }: CTABannerProps) {
  const t = await getTranslations('ctaBanner')
  const resolvedCta = ctaText ?? t('defaultCta')
  return (
    <div className="bg-cta-gradient rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <p className="text-white text-lg sm:text-xl font-semibold text-center sm:text-left">{text}</p>
      <Button href={ctaHref} className="bg-white text-brand-purple-900 hover:bg-gray-100 flex-shrink-0">
        {resolvedCta} <ArrowRightIcon size={18} />
      </Button>
    </div>
  )
}
