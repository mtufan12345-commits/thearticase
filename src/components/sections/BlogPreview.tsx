import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { ArrowRightIcon, CalendarIcon } from '@/components/ui/Icons'
import { blogPosts } from '@/lib/blog'

const previewPosts = blogPosts.slice(0, 3)

export default async function BlogPreview() {
  const t = await getTranslations('blogPreview')
  const locale = t('locale')
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {previewPosts.map((post, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <Card hover className="overflow-hidden h-full flex flex-col">
                <div className="aspect-video bg-gradient-to-br from-brand-purple-100 to-brand-pink-100 overflow-hidden">
                  {post.image && <img width="1200" height="800" src={post.image} alt={post.title} className="w-full h-full object-cover" />}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="purple">{post.category}</Badge>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <CalendarIcon size={12} />
                      {new Date(post.date).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <Button href={`/blog/${post.slug}`} variant="ghost" size="sm" className="self-start">
                    {t('read')} <ArrowRightIcon size={14} />
                  </Button>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="text-center mt-12">
          <Button href="/blog" variant="outline">
            {t('all')} <ArrowRightIcon size={16} />
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}
