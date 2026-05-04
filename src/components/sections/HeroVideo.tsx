'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Button from '@/components/ui/Button'
import { ArrowRightIcon, SparklesIcon, ClockIcon, SmartphoneIcon, MapPinIcon, ShoppingBagIcon } from '@/components/ui/Icons'

interface RotatingWord { text: string; emoji: string }

function RotatingText({ words }: { words: RotatingWord[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [words.length])

  const current = words[index] || { text: '', emoji: '' }

  return (
    <span className="inline-flex items-center justify-center min-w-[200px] sm:min-w-[300px] md:min-w-[380px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 40, opacity: 0, rotateX: -45 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -40, opacity: 0, rotateX: 45 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 sm:gap-3 hero-shimmer"
        >
          <span className="text-2xl sm:text-4xl md:text-5xl">{current.emoji}</span>
          <span>{current.text}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function CaseTypeSelector({ types }: { types: string[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % types.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [types.length])

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {types.map((type, i) => (
        <motion.button
          key={type}
          onClick={() => setActive(i)}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            i === active
              ? 'bg-brand-pink-500 text-white shadow-lg shadow-brand-pink-500/30'
              : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={i === active ? { scale: [1, 1.08, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          {type}
        </motion.button>
      ))}
    </div>
  )
}

function FloatingCTA({ label }: { label: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 z-40 sm:top-[4.5rem]"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <Link href="/webshop/ontwerp">
            <motion.div
              className="flex items-center gap-2 bg-gradient-to-r from-brand-purple-700 to-brand-pink-500 text-white rounded-full px-4 py-2 sm:px-5 sm:py-2.5 shadow-lg shadow-brand-pink-500/25 cursor-pointer text-sm font-medium backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SparklesIcon size={14} />
              <span>{label}</span>
              <ArrowRightIcon size={14} />
            </motion.div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function FloatingParticle({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-brand-pink-400/30"
      style={{ width: size, height: size, left: `${x}%` }}
      initial={{ bottom: -20, opacity: 0 }}
      animate={{
        bottom: ['0%', '100%'],
        opacity: [0, 0.8, 0],
        x: [0, Math.random() * 60 - 30],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: 'easeOut',
      }}
    />
  )
}

export default function HeroVideo() {
  const t = useTranslations('heroVideo')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    })
  }, [])

  const rotatingWords = t.raw('rotatingWords') as RotatingWord[]
  const caseTypes = t.raw('caseTypes') as string[]
  const trustItems = [
    { icon: ClockIcon, text: t('trust.ready') },
    { icon: SmartphoneIcon, text: t('trust.models') },
    { icon: MapPinIcon, text: t('trust.everywhere') },
    { icon: ShoppingBagIcon, text: t('trust.online') },
  ]

  return (
    <>
      <FloatingCTA label={t('floatingCta')} />
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Background image with parallax */}
        <motion.div
          className="absolute inset-[-20px]"
          animate={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        >
          <img width="1200" height="800" fetchPriority="high" src="/images/hero/hero-event.webp" alt={t('heroAlt')} className="w-full h-full object-cover scale-105" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple-900/85 via-brand-purple-900/65 to-brand-purple-900/90" />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <FloatingParticle key={i} delay={i * 0.8} x={5 + (i * 8)} size={4 + Math.random() * 6} />
          ))}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-pink-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-purple-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-8 hero-glow">
              <SparklesIcon size={16} className="text-brand-pink-400 animate-spin-slow" />
              <span className="text-white/90 text-sm font-medium">{t('badge')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </div>
          </motion.div>

          {/* Main heading with rotating words */}
          <motion.h1
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block mb-2">{t('titleLine1')}</span>
            <span className="text-brand-pink-400 block">
              <RotatingText words={rotatingWords} />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-5 px-2 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t('subtitleLine1')}
            <br className="hidden sm:block" />
            <span className="text-brand-pink-300 font-medium">{t('subtitleHighlight')}</span>{t('subtitleLine2')}
          </motion.p>

          {/* Interactive case type selector */}
          <motion.div
            className="flex justify-center mb-7"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <CaseTypeSelector types={caseTypes} />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button href="/webshop" size="lg" className="hero-cta-glow">
                <ShoppingBagIcon size={18} /> {t('cta.order')}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button href="/webshop/ontwerp" variant="outline" size="lg" className="border-brand-pink-400/50 text-white hover:bg-brand-pink-500/20 hover:text-white hover:border-brand-pink-400 backdrop-blur-sm">
                <SparklesIcon size={18} /> {t('cta.design')}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button href="/contact" variant="outline" size="lg" className="border-white/20 text-white/80 hover:bg-white/10 hover:text-white backdrop-blur-sm">
                {t('cta.rent')} <ArrowRightIcon size={16} />
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated pointer to webshop */}
          <motion.div
            className="mt-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <Link
              href="/webshop/ontwerp"
              className="inline-flex items-center gap-2 text-brand-pink-300 hover:text-brand-pink-200 text-sm font-medium transition-colors group"
            >
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="text-lg"
              >
                👆
              </motion.span>
              <span>{t('pointer')}</span>
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
              >
                <ArrowRightIcon size={14} />
              </motion.span>
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-8 sm:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {trustItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 text-white/70 text-sm bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10"
                whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,255,255,0.12)' }}
              >
                <item.icon size={14} className="text-brand-pink-400" />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-brand-pink-400"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>
    </>
  )
}
