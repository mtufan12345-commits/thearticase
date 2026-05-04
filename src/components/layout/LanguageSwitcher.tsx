'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'

interface LanguageSwitcherProps {
  className?: string
  scrolled?: boolean
}

export default function LanguageSwitcher({ className = '', scrolled }: LanguageSwitcherProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const switchTo = (next: 'nl' | 'en') => {
    if (next === locale) return
    // pathname is like `/nl/verhuur` → swap the first segment
    const segments = pathname.split('/')
    // segments[0]==='' (leading slash), segments[1] is the current locale
    if (segments.length >= 2) {
      segments[1] = next
    }
    const newPath = segments.join('/') || `/${next}`
    startTransition(() => {
      router.replace(newPath)
    })
  }

  const baseBtn =
    'px-2 py-1 text-xs font-semibold rounded transition-colors uppercase tracking-wider'
  const activeCls = scrolled
    ? 'bg-brand-purple-600 text-white'
    : 'bg-white/20 text-white'
  const inactiveCls = scrolled
    ? 'text-gray-500 hover:text-brand-purple-600'
    : 'text-white/60 hover:text-white'

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label="Language switcher"
      aria-disabled={isPending}
    >
      <button
        type="button"
        onClick={() => switchTo('nl')}
        className={`${baseBtn} ${locale === 'nl' ? activeCls : inactiveCls}`}
        aria-pressed={locale === 'nl'}
        aria-label="Nederlands"
      >
        NL
      </button>
      <span className={scrolled ? 'text-gray-300' : 'text-white/30'}>/</span>
      <button
        type="button"
        onClick={() => switchTo('en')}
        className={`${baseBtn} ${locale === 'en' ? activeCls : inactiveCls}`}
        aria-pressed={locale === 'en'}
        aria-label="English"
      >
        EN
      </button>
    </div>
  )
}
