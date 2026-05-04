import { getLocale } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import { StarIcon } from '@/components/ui/Icons'
import { getTestimonials } from '@/lib/i18n-data'

interface TestimonialsProps {
  filter?: string
  limit?: number
  title?: string
}

export default async function Testimonials({ filter, limit = 4, title }: TestimonialsProps) {
  const locale = await getLocale()
  const testimonials = getTestimonials(locale)
  const filtered = filter ? testimonials.filter((t) => t.eventType === filter) : testimonials
  const shown = filtered.slice(0, limit)

  const defaultTitle =
    locale === 'en' ? (
      <>What Our Clients <GradientText>Say</GradientText></>
    ) : (
      <>Wat Onze Klanten <GradientText>Zeggen</GradientText></>
    )

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {title ? title : defaultTitle}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {shown.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <Card hover className="p-6 h-full flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <StarIcon key={j} size={16} className={j < t.rating ? 'text-yellow-400' : 'text-gray-200'} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}{t.company ? ` — ${t.company}` : ''}</p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
