import { Metadata } from 'next'
import CitationBlock from '@/components/seo/CitationBlock'
import HeroSimple from '@/components/sections/HeroSimple'
import FadeIn from '@/components/ui/FadeIn'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { ArrowRightIcon, CalendarIcon } from '@/components/ui/Icons'
import StructuredData from '@/components/seo/StructuredData'
import { breadcrumbSchema } from '@/lib/schema'
import { blogPosts } from '@/lib/blog'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
  title: 'Blog',
  description: 'Artikelen over custom telefoonhoesjes, evenementen en onze ervaringen op locatie. Praktische tips en achtergronden.',
  alternates: {
      canonical: `https://thearticase.nl/${locale}/blog`,
      languages: {
        nl: 'https://thearticase.nl/nl/blog',
        en: 'https://thearticase.nl/en/blog',
        'x-default': 'https://thearticase.nl/nl/blog',
      },
    },
  }
}

export default function BlogPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: 'Blog', url: '/blog' }])} />
      <HeroSimple
        title="Blog"
        highlight="& Inspiratie"
        description="Tips, trends en inspiratie over custom telefoonhoesjes en evenementen."
        breadcrumbs={[{ label: 'Blog' }]}
        backgroundImage="/images/lifestyle/women-phone.jpg"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 max-w-3xl">
            <p className="text-gray-600 leading-relaxed">
              Op ons blog delen we alles over de wereld van custom telefoonhoesje printing, van praktische tips voor evenementenorganisatoren tot de nieuwste trends in personalisatie en UV-printtechnologie. Ontdek hoe andere bedrijven en evenementen onze printers hebben ingezet, lees over de techniek achter het printen en laat je inspireren voor jouw volgende activatie. Of je nu een festival organiseert, een beurs plant of zoekt naar een origineel cadeau-idee: hier vind je de inspiratie.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card hover className="overflow-hidden h-full flex flex-col">
                  <div className="aspect-video bg-gradient-to-br from-brand-purple-100 to-brand-pink-100 overflow-hidden">
                    <img width="1200" height="800" src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="purple">{post.category}</Badge>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <CalendarIcon size={12} />
                        {new Date(post.date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <h2 className="font-heading text-lg font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{post.readTime} min leestijd</span>
                      <Button href={`/blog/${post.slug}`} variant="ghost" size="sm">
                        Lees Meer <ArrowRightIcon size={14} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    
      <CitationBlock question="Wat schrijft TheArtiCase op het blog?" answer="Het TheArtiCase blog behandelt onderwerpen als telefoonhoesje printing op evenementen, UV-LED printtechnologie, bruiloft- en festivaltrends, marketing ROI van branded hoesjes en creatieve ideeën voor custom telefoonhoesjes." />
      </>
  )
}
