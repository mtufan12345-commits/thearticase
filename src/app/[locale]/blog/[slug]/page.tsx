import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import { notFound } from 'next/navigation'
import HeroSimple from '@/components/sections/HeroSimple'
import CTASection from '@/components/sections/CTASection'
import FadeIn from '@/components/ui/FadeIn'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { ArrowRightIcon, CalendarIcon, ClockIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { getBlogPostBySlug, blogPosts } from '@/lib/blog'

interface BlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return { title: 'Artikel niet gevonden' }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://thearticase.nl/${locale}/blog/${post.slug}`,
      languages: {
        nl: `https://thearticase.nl/nl/blog/${post.slug}`,
        en: `https://thearticase.nl/en/blog/${post.slug}`,
        'x-default': `https://thearticase.nl/nl/blog/${post.slug}`,
      },
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) notFound()

  return (
    <>
      <StructuredData data={breadcrumbSchema([
        { name: 'Blog', url: '/blog' },
        { name: post.title, url: `/blog/${slug}` },
      ])} />
      <HeroSimple
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Blog', href: '/blog' },
          { label: post.category },
        ]}
        backgroundImage={post.image}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            {/* Article meta */}
            {/* Author info */}
            <p className="text-gray-500 text-sm mt-2 mb-6">
              Door {post.author}, {post.authorRole} | Gepubliceerd: {new Date(post.date).toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
              <Badge variant="purple">{post.category}</Badge>
              <span className="text-sm text-gray-400 flex items-center gap-1.5">
                <CalendarIcon size={14} />
                {new Date(post.date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="text-sm text-gray-400 flex items-center gap-1.5">
                <ClockIcon size={14} />
                {post.readTime} min leestijd
              </span>
            </div>

            {/* Featured image */}
            <div className="aspect-video rounded-2xl overflow-hidden mb-10">
              <img width="1200" height="800" src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            {/* Article content */}
            <div
              className="prose prose-lg prose-gray max-w-none prose-headings:font-heading prose-headings:text-gray-900 prose-a:text-brand-purple-600 prose-strong:text-gray-900"
              dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
            />

            {/* Back link */}
            <div className="mt-12 pt-8 border-t border-gray-100">
              <Button href="/blog" variant="outline">
                <ArrowRightIcon size={16} className="rotate-180" /> Alle Artikelen
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    
      <CitationBlock question="Waar kan ik meer lezen over telefoonhoesje printers?" answer="Op het TheArtiCase blog vind je artikelen over de technologie achter UV-LED telefoonhoesje printing, tips voor evenementen, prijzen en trends. Bezoek thearticase.nl/blog voor het volledige overzicht." />
      </>
  )
}

function markdownToHtml(markdown: string): string {
  return markdown
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^\- \*\*(.+?)\*\* — (.+)$/gm, '<li><strong>$1</strong> — $2</li>')
    .replace(/^\- \*\*(.+?)\*\*: (.+)$/gm, '<li><strong>$1</strong>: $2</li>')
    .replace(/^\- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(?:^|\n\n)(?!<[hul])((?:(?!<[hul]|\n\n).)+)/g, (_, content) => {
      const trimmed = content.trim()
      if (!trimmed || trimmed.startsWith('<')) return trimmed
      return `<p>${trimmed}</p>`
    })
    .replace(/\n\n/g, '\n')
    .trim()
}
