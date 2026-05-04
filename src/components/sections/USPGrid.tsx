import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import { ZapIcon, SmartphoneIcon, MapPinIcon, PaletteIcon } from '@/components/ui/Icons'

const icons = [ZapIcon, SmartphoneIcon, MapPinIcon, PaletteIcon]

export default async function USPGrid() {
  const t = await getTranslations('uspGrid')
  const usps = t.raw('usps') as { title: string; description: string }[]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, i) => {
            const Icon = icons[i] || ZapIcon
            return (
              <FadeIn key={i} delay={i * 0.1}>
                <Card hover className="p-8 text-center h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-cta-gradient text-white mb-5">
                    <Icon size={28} />
                  </div>
                  <p className="font-heading text-xl font-bold text-gray-900 mb-3">{usp.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{usp.description}</p>
                </Card>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
