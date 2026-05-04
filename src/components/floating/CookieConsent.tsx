'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Button from '@/components/ui/Button'

export default function CookieConsent() {
  const t = useTranslations('cookieConsent')
  const [show, setShow] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  // Reserve space at the bottom of the page so the banner never overlaps
  // form fields, sticky CTAs, or other interactive elements.
  useEffect(() => {
    if (!show) {
      document.body.style.paddingBottom = ''
      return
    }
    const measure = () => {
      const h = bannerRef.current?.offsetHeight ?? 0
      document.body.style.paddingBottom = h ? `${h + 16}px` : ''
    }
    measure()
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('resize', measure)
      document.body.style.paddingBottom = ''
    }
  }, [show])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShow(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={bannerRef}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 md:px-6 md:pb-6"
        >
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-xl border border-gray-100 px-4 py-3 md:px-5 md:py-4">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-5">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <span className="font-semibold text-gray-900">{t('heading')} </span>
                  {t('bodyBefore')}
                  <Link href="/privacy" className="text-brand-purple-600 underline">{t('link')}</Link>
                  {t('bodyAfter')}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="ghost" size="sm" onClick={decline}>
                  {t('decline')}
                </Button>
                <Button size="sm" onClick={accept}>
                  {t('accept')}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
