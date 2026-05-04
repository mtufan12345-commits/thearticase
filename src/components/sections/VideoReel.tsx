'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'

interface VideoReelProps {
  title?: string
  highlight?: string
  subtitle?: string
  videos: { src: string; title: string }[]
}

function AutoPlayVideo({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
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
      className="relative rounded-2xl overflow-hidden group aspect-square sm:aspect-video"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3 sm:p-4">
        <p className="text-white text-xs sm:text-sm font-medium drop-shadow-lg">{title}</p>
      </div>
    </motion.div>
  )
}

export default function VideoReel({ title, highlight, subtitle, videos }: VideoReelProps) {
  const t = useTranslations('videoReel')
  const resolvedTitle = title ?? t('defaultTitle')
  const resolvedHighlight = highlight ?? t('defaultHighlight')
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-10 sm:mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {resolvedTitle} <GradientText>{resolvedHighlight}</GradientText>
          </h2>
          {subtitle && (
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
          )}
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {videos.map((video, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <AutoPlayVideo src={video.src} title={video.title} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
