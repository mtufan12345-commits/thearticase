'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { SITE_CONFIG, NAV_LINKS } from '@/lib/constants'
import { NAV_LINKS_EN } from '@/lib/constants-en'
import { PhoneIcon, MenuIcon, ChevronDownIcon } from '@/components/ui/Icons'
import Button from '@/components/ui/Button'
import MobileMenu from './MobileMenu'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const locale = useLocale()
  const tNav = useTranslations('nav')
  const tCommon = useTranslations('common')

  const navLinks = locale === 'en' ? NAV_LINKS_EN : NAV_LINKS
  const localePrefix = `/${locale}`

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const withLocale = (href: string) => {
    if (href === '/') return localePrefix
    return `${localePrefix}${href}`
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href={localePrefix} className="font-heading text-2xl font-bold gradient-text">
              TheArtiCase
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  <Link
                    href={withLocale(link.href)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${scrolled ? 'text-gray-700 hover:text-brand-purple-600 hover:bg-brand-purple-50' : 'text-white/90 hover:text-white hover:bg-white/10'}`}
                  >
                    {link.label}
                    {'children' in link && <ChevronDownIcon className="inline ml-1" size={14} />}
                  </Link>
                  {'children' in link && link.children && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[200px]">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={withLocale(child.href)}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-brand-purple-50 hover:text-brand-purple-600 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <LanguageSwitcher scrolled={scrolled} />
              <a href={`tel:${SITE_CONFIG.phone}`} className={`flex items-center gap-2 text-sm font-medium ${scrolled ? 'text-gray-700' : 'text-white/90'}`}>
                <PhoneIcon size={16} />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <Button href={withLocale('/contact')} size="sm">
                {tCommon('requestQuote')}
              </Button>
            </div>

            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2.5 ${scrolled ? 'text-gray-700' : 'text-white'}`}
              aria-label={tNav('menuOpen')}
            >
              <MenuIcon size={28} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
