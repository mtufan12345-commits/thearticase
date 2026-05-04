import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import Button from '@/components/ui/Button'
import { ArrowRightIcon, HeartIcon, BuildingIcon, MusicIcon, TargetIcon } from '@/components/ui/Icons'
import { eventTypes } from '@/lib/events'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  heart: HeartIcon,
  building: BuildingIcon,
  music: MusicIcon,
  target: TargetIcon,
}

export default async function EventTypes() {
  const t = await getTranslations('eventTypes')
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {eventTypes.map((event, i) => {
            const Icon = iconMap[event.icon] || HeartIcon
            return (
              <FadeIn key={event.id} delay={i * 0.1}>
                <Card hover className="p-6 h-full flex flex-col">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-purple-100 text-brand-purple-600 mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{event.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{event.description}</p>
                  <Button href={`/evenementen/${event.slug}`} variant="ghost" size="sm" className="self-start">
                    {t('more')} <ArrowRightIcon size={14} />
                  </Button>
                </Card>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
