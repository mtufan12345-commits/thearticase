'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import FadeIn from '@/components/ui/FadeIn'
import GradientText from '@/components/ui/GradientText'
import { ArrowRightIcon, TruckIcon, PartyPopperIcon, SmartphoneIcon } from '@/components/ui/Icons'

const icons = [TruckIcon, PartyPopperIcon, SmartphoneIcon]
const hrefs = ['/verhuur', '/evenementen', '/webshop']
const images = [
  '/images/klanten/fotos/3.jpg',
  '/images/events/bruiloft.webp',
  '/images/cases/custom-case-1.webp',
]

interface Service {
  title: string
  subtitle: string
  description: string
  cta: string
  stats: { value: string; label: string }[]
}

function ServiceCard({ service, index }: { service: Service & { icon: typeof TruckIcon; href: string; image: string }; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <FadeIn delay={index * 0.15} className={index === 0 ? 'md:row-span-2' : ''}>
      <Link href={service.href} className="block h-full">
        <motion.div
          className="group relative overflow-hidden rounded-3xl h-full min-h-[280px] sm:min-h-[320px] cursor-pointer"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background image */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <img width="1200" height="800" loading="lazy"
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-500" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
            {/* Icon badge */}
            <motion.div
              className="absolute top-5 right-5 w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20"
              animate={{ rotate: isHovered ? 8 : 0, scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <service.icon size={22} className="text-white" />
            </motion.div>

            {/* Subtitle */}
            <motion.span
              className="text-brand-pink-400 text-xs font-semibold uppercase tracking-wider mb-2"
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {service.subtitle}
            </motion.span>

            {/* Title */}
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-white/75 text-sm leading-relaxed mb-5 max-w-md">
              {service.description}
            </p>

            {/* Stats row */}
            <motion.div
              className="flex gap-6 mb-5"
              initial={false}
              animate={{ opacity: isHovered ? 1 : 0.7, y: isHovered ? 0 : 4 }}
              transition={{ duration: 0.3 }}
            >
              {service.stats.map((stat, j) => (
                <div key={j}>
                  <p className="text-white font-heading font-bold text-lg">{stat.value}</p>
                  <p className="text-white/60 text-xs">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="flex items-center gap-2 text-white font-semibold text-sm"
              animate={{ x: isHovered ? 6 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {service.cta}
              <motion.span
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
              >
                <ArrowRightIcon size={16} />
              </motion.span>
            </motion.div>

            {/* Animated bottom line */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-purple-500 to-brand-pink-500"
              initial={{ width: '0%' }}
              animate={{ width: isHovered ? '100%' : '0%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      </Link>
    </FadeIn>
  )
}

export default function ServicesOverview() {
  const t = useTranslations('servicesOverview')
  const rawServices = t.raw('services') as Service[]
  const services = rawServices.map((s, i) => ({
    ...s,
    icon: icons[i] || TruckIcon,
    href: hrefs[i] || '/',
    image: images[i] || '',
  }))

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12 sm:mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('titlePre')} <GradientText>{t('titleHighlight')}</GradientText>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
