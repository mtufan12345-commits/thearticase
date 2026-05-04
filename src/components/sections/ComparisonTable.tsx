import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import { CheckIcon, XIcon } from '@/components/ui/Icons'

const compareFlags: { artiCase: boolean; fotobooth: boolean }[] = [
  { artiCase: true, fotobooth: false },
  { artiCase: true, fotobooth: true },
  { artiCase: true, fotobooth: false },
  { artiCase: true, fotobooth: false },
  { artiCase: true, fotobooth: true },
  { artiCase: true, fotobooth: false },
  { artiCase: true, fotobooth: true },
  { artiCase: true, fotobooth: true },
  { artiCase: true, fotobooth: false },
  { artiCase: true, fotobooth: false },
]

export default async function ComparisonTable() {
  const t = await getTranslations('comparisonTable')
  const featureLabels = t.raw('features') as string[]
  const rows = featureLabels.map((label, i) => ({
    feature: label,
    artiCase: compareFlags[i]?.artiCase ?? true,
    fotobooth: compareFlags[i]?.fotobooth ?? false,
  }))

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
          <p className="text-gray-600 text-lg">{t('subtitle')}</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <div className="overflow-hidden rounded-2xl border border-gray-200 min-w-[480px] sm:min-w-0">
            <table className="w-full">
              <thead>
                <tr className="bg-brand-purple-900 text-white">
                  <th className="text-left p-4 font-heading font-semibold">{t('headers.feature')}</th>
                  <th className="text-center p-4 font-heading font-semibold">{t('headers.artiCase')}</th>
                  <th className="text-center p-4 font-heading font-semibold">{t('headers.fotobooth')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-4 text-sm text-gray-700">{row.feature}</td>
                    <td className="p-4 text-center">
                      {row.artiCase ? (
                        <CheckIcon size={20} className="text-green-500 mx-auto" />
                      ) : (
                        <XIcon size={20} className="text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.fotobooth ? (
                        <CheckIcon size={20} className="text-green-500 mx-auto" />
                      ) : (
                        <XIcon size={20} className="text-red-400 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
