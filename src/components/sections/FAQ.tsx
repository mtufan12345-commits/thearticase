import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import FAQItem from '@/components/ui/FAQItem'
import GradientText from '@/components/ui/GradientText'
import StructuredData from '@/components/seo/StructuredData'
import { faqPageSchema } from '@/lib/schema'
import type { FAQ as FAQType } from '@/lib/types'

interface FAQSectionProps {
  faqs: FAQType[]
  title?: string
  subtitle?: string
  showSchema?: boolean
}

export default async function FAQSection({ faqs, title, subtitle, showSchema = true }: FAQSectionProps) {
  const t = await getTranslations('faq')
  const resolvedTitle = title ?? t('defaultTitle')
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      {showSchema && <StructuredData data={faqPageSchema(faqs)} />}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            <GradientText>{resolvedTitle}</GradientText>
          </h2>
          {subtitle && <p className="text-gray-600 text-lg">{subtitle}</p>}
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
