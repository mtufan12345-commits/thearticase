import type { Metadata } from 'next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/floating/WhatsAppButton'
import CookieConsent from '@/components/floating/CookieConsent'
import StructuredData from '@/components/seo/StructuredData'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import { SITE_CONFIG } from '@/lib/constants'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  let title: string = `${SITE_CONFIG.name} | Custom Telefoonhoesjes Bedrukt op Locatie`
  let description: string = SITE_CONFIG.description
  try {
    const t = await getTranslations({ locale, namespace: 'metadata' })
    title = t('home.title')
    description = t('home.description')
  } catch {
    // fall back to defaults if metadata namespace missing
  }
  return {
    title: {
      default: title,
      template: `%s | ${SITE_CONFIG.name}`,
    },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        nl: '/nl',
        en: '/en',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'nl' ? 'nl_NL' : 'en_US',
      siteName: SITE_CONFIG.name,
      title,
      description,
    },
    other: {
      'geo.region': 'NL-ZH',
      'geo.placename': 'Den Haag',
      'geo.position': '52.0705;4.3007',
      ICBM: '52.0705, 4.3007',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  // Inline script sets html.lang on /en routes (root layout uses lang="nl"
  // by default to keep root sync — required so metadata stays in <head>
  // instead of being streamed into <body> by React 19 SSR).
  const langScript = `document.documentElement.lang='${locale}';`

  return (
    <NextIntlClientProvider>
      <script dangerouslySetInnerHTML={{ __html: langScript }} />
      <StructuredData data={[organizationSchema(), websiteSchema()]} />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </NextIntlClientProvider>
  )
}
