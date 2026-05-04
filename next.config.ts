import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb',
    },
    // Force non-streamed (blocking) HTML for SEO crawlers so <title>,
    // <meta description>, <canonical>, and <hreflang> always render
    // inside <head>. Without this, async generateMetadata pushes them
    // into <body> via React's late-stream — which Screaming Frog and
    // even Googlebot interpret as 'metadata outside head'.
    // @ts-expect-error - htmlLimitedBots exists in Next.js 15.4+ runtime but missing from TS types
    htmlLimitedBots: "crawler|bot|spider|frog|seo|Googlebot|Bingbot|Yandex|Baidu|Slurp|Sogou|DuckDuckBot|Applebot|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp",
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default withNextIntl(nextConfig)
