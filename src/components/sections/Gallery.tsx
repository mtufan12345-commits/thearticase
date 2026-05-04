import { getTranslations } from 'next-intl/server'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'

interface GalleryProps {
  title?: string
}

const galleryImages = [
  { src: '/images/klanten/fotos/8.jpg', alt: 'Vader en kind met matching family foto hoesjes', aspect: 'aspect-[4/5]' },
  { src: '/images/klanten/fotos/6.jpg', alt: 'Drie custom anime hoesjes naast elkaar', aspect: 'aspect-square' },
  { src: '/images/klanten/fotos/17.jpg', alt: 'Blije bezoekers op beurs tonen hun custom hoesje', aspect: 'aspect-[5/4]' },
  { src: '/images/klanten/fotos/7.jpg', alt: 'Close-up van anime-stijl custom telefoonhoesje', aspect: 'aspect-[4/5]' },
  { src: '/images/klanten/fotos/5.jpg', alt: 'Custom printed hoesje met kleurrijk design', aspect: 'aspect-square' },
  { src: '/images/klanten/fotos/4.jpg', alt: 'Telefoon met matching custom hoesje - concert foto', aspect: 'aspect-[5/4]' },
  { src: '/images/klanten/fotos/19.jpg', alt: 'Custom hoesje resultaat op een evenement', aspect: 'aspect-[4/5]' },
  { src: '/images/klanten/fotos/18.jpg', alt: 'Vrouw lachend met haar nieuwe custom hoesje op beurs', aspect: 'aspect-square' },
]

export default async function Gallery({ title }: GalleryProps) {
  const t = await getTranslations('gallery')
  const resolvedTitle = title ?? t('defaultTitle')
  return (
    <section className="py-12 sm:py-16 lg:py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            <GradientText>{resolvedTitle}</GradientText>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
          {galleryImages.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <figure className="m-0">
                <div className={`${item.aspect} rounded-2xl overflow-hidden group cursor-pointer`}>
                  <img width="1200" height="800" loading="lazy"
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <figcaption className="text-xs text-gray-500 mt-2 text-center">{item.alt}</figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
