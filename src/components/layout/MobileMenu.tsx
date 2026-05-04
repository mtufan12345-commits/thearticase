'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { SITE_CONFIG, NAV_LINKS } from '@/lib/constants'
import { NAV_LINKS_EN } from '@/lib/constants-en'
import { XIcon, PhoneIcon, WhatsAppIcon, MailIcon } from '@/components/ui/Icons'
import Button from '@/components/ui/Button'
import LanguageSwitcher from './LanguageSwitcher'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const locale = useLocale()
  const tNav = useTranslations('nav')
  const tCommon = useTranslations('common')
  const navLinks = locale === 'en' ? NAV_LINKS_EN : NAV_LINKS
  const localePrefix = `/${locale}`
  const withLocale = (href: string) => (href === '/' ? localePrefix : `${localePrefix}${href}`)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 lg:hidden overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <span className="font-heading text-xl font-bold gradient-text">TheArtiCase</span>
                <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700" aria-label={tNav('menuClose')}>
                  <XIcon size={24} />
                </button>
              </div>

              <div className="mb-6">
                <LanguageSwitcher scrolled />
              </div>

              <nav className="space-y-1 mb-8">
                {navLinks.map((link) => (
                  <div key={link.href}>
                    <Link
                      href={withLocale(link.href)}
                      onClick={onClose}
                      className="block px-4 py-3 text-lg font-medium text-gray-900 hover:bg-brand-purple-50 hover:text-brand-purple-600 rounded-xl transition-colors"
                    >
                      {link.label}
                    </Link>
                    {'children' in link && link.children && (
                      <div className="ml-4 space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={withLocale(child.href)}
                            onClick={onClose}
                            className="block px-4 py-3 text-sm text-gray-600 hover:text-brand-purple-600 hover:bg-brand-purple-50 rounded-lg transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="space-y-3 mb-8">
                <Button href={withLocale('/contact')} className="w-full justify-center">
                  {tCommon('requestQuote')}
                </Button>
                <Button href={SITE_CONFIG.whatsapp} variant="whatsapp" className="w-full justify-center">
                  <WhatsAppIcon size={18} /> WhatsApp
                </Button>
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-3 text-gray-600 hover:text-brand-purple-600">
                  <PhoneIcon size={18} /> {SITE_CONFIG.phoneDisplay}
                </a>
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 text-gray-600 hover:text-brand-purple-600">
                  <MailIcon size={18} /> {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
