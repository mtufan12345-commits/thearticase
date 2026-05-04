'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'

interface Video {
  src: string
  title: string
}

const videoSources: string[] = [
  '/images/videos/klanten.mp4',
  '/images/klanten/fotos/9.mp4',
  '/images/klanten/fotos/11.mp4',
  '/images/klanten/fotos/15.mp4',
  '/images/klanten/fotos/13.mp4',
  '/images/videos/prints-1.mp4',
  '/images/klanten/fotos/10.mp4',
  '/images/videos/hoesjes-1.mp4',
  '/images/klanten/fotos/14.mp4',
  '/images/klanten/fotos/12.mp4',
  '/images/klanten/fotos/16.mp4',
  '/images/videos/hoesjes-2.mp4',
  '/images/videos/prints-2.mp4',
]

function AutoPlayVideo({ video, featured }: { video: Video; featured?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [, setIsVisible] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.play().catch(() => {})
        } else if (!entry.isIntersecting && videoRef.current) {
          videoRef.current.pause()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (hasError) return null

  return (
    <motion.div
      ref={containerRef}
      className={`relative rounded-2xl overflow-hidden group ${
        featured ? 'aspect-video' : 'aspect-square sm:aspect-video'
      }`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <video
        ref={videoRef}
        src={video.src}
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-brand-purple-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-white text-sm font-medium">{video.title}</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3 sm:p-4">
        <p className="text-white text-xs sm:text-sm font-medium drop-shadow-lg">{video.title}</p>
      </div>

    </motion.div>
  )
}

export default function VideoShowcase() {
  const t = useTranslations('videoShowcase')
  const titles = t.raw('videos') as string[]
  const videos: Video[] = videoSources.map((src, i) => ({ src, title: titles[i] || '' }))

  return (
    <section className="py-16 sm:py-20 bg-brand-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </FadeIn>

        <FadeIn>
          <AutoPlayVideo video={videos[0]} featured />
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4">
          {videos.slice(1, 5).map((video, i) => (
            <FadeIn key={i} delay={(i + 1) * 0.1}>
              <AutoPlayVideo video={video} />
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4">
          {videos.slice(5, 9).map((video, i) => (
            <FadeIn key={i} delay={(i + 1) * 0.1}>
              <AutoPlayVideo video={video} />
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4">
          {videos.slice(9, 13).map((video, i) => (
            <FadeIn key={i} delay={(i + 1) * 0.1}>
              <AutoPlayVideo video={video} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
