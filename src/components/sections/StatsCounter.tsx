'use client'

import { useTranslations } from 'next-intl'
import FadeIn from '@/components/ui/FadeIn'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

const statsMeta = [
  { target: 20, suffix: '+' },
  { target: 4000, suffix: '+' },
  { target: 150, suffix: '+' },
  { target: 20, suffix: '+' },
]

export default function StatsCounter() {
  const t = useTranslations('statsCounter')
  const labels = (t.raw('stats') as { label: string }[]).map((s) => s.label)

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-brand-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {statsMeta.map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center">
                <div className="font-heading text-3xl sm:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="text-white/80 text-sm">{labels[i]}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
