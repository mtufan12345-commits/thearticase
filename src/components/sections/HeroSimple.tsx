'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

interface HeroSimpleProps {
  title: string
  highlight?: string
  description: string
  breadcrumbs: { label: string; href?: string }[]
  backgroundImage?: string
}

export default function HeroSimple({ title, highlight, description, breadcrumbs, backgroundImage }: HeroSimpleProps) {
  const tCommon = useTranslations('common')
  return (
    <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden bg-brand-purple-900 pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
      {/* Background image */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            width={1200}
            height={800}
            src={backgroundImage}
            alt={title || "TheArtiCase"}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-purple-900/80" />
        </div>
      )}

      {/* Mesh gradient background */}
      <div className="absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(168,85,247,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(236,72,153,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(107,33,168,0.2),transparent)]" />
      </div>

      {/* Floating glow orbs */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <div
          className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-brand-pink-500/10 rounded-full blur-[100px] animate-pulse"
          style={{ animationDuration: '6s' }}
        />
        <div
          className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-brand-purple-400/10 rounded-full blur-[80px] animate-pulse"
          style={{ animationDuration: '8s', animationDelay: '3s' }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[200px] h-[200px] bg-brand-pink-400/8 rounded-full blur-[60px] animate-pulse"
          style={{ animationDuration: '7s', animationDelay: '1.5s' }}
        />
      </div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 z-[3] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Glassmorphism breadcrumbs */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] rounded-full px-5 py-2 text-sm shadow-lg shadow-black/10"
          >
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              {tCommon('home')}
            </Link>
            {breadcrumbs.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="text-white/30">/</span>
                {item.href ? (
                  <Link href={item.href} className="text-white/60 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        </motion.div>

        {/* Heading with staggered blur-to-sharp */}
        <motion.h1
          className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}{' '}
          {highlight && (
            <span className="bg-gradient-to-r from-brand-pink-400 via-brand-pink-300 to-purple-300 bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          {description}
        </motion.p>
      </div>

      {/* Bottom gradient fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/50 to-transparent z-[4]" />
    </section>
  )
}
