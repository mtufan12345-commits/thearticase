'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SITE_CONFIG } from '@/lib/constants'
import { WhatsAppIcon, XIcon } from '@/components/ui/Icons'

export default function WhatsAppButton() {
  const t = useTranslations('whatsapp')
  const [visible, setVisible] = useState(false)
  const [tooltip, setTooltip] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    const tooltipTimer = setTimeout(() => setTooltip(false), 8000)
    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full right-0 mb-3 bg-white rounded-xl shadow-lg p-3 pr-8 min-w-[180px] max-w-[calc(100vw-60px)]"
          >
            <button onClick={() => setTooltip(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" aria-label={t('closeLabel')}>
              <XIcon size={14} />
            </button>
            <p className="text-sm text-gray-700 font-medium">{t('tooltipTitle')}</p>
            <p className="text-xs text-gray-500 mt-1">{t('tooltipSub')}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={SITE_CONFIG.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        aria-label={t('ariaLabel')}
      >
        <WhatsAppIcon size={28} />
      </motion.a>
    </div>
  )
}
