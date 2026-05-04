import { ImageResponse } from 'next/og'

export const alt = 'TheArtiCase - Custom Telefoonhoesjes op Locatie'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1A0533 0%, #6B21A8 40%, #EC4899 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 100,
            height: 100,
            borderRadius: 24,
            background: 'rgba(255,255,255,0.15)',
            marginBottom: 32,
            fontSize: 56,
            fontWeight: 800,
            color: 'white',
          }}
        >
          A
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: 'white',
            marginBottom: 16,
            letterSpacing: -2,
          }}
        >
          TheArtiCase
        </div>
        <div
          style={{
            fontSize: 28,
            color: 'rgba(255,255,255,0.8)',
            maxWidth: 700,
            textAlign: 'center',
            lineHeight: 1.4,
          }}
        >
          Custom Telefoonhoesjes Bedrukt op Locatie
        </div>
        <div
          style={{
            display: 'flex',
            gap: 24,
            marginTop: 40,
            fontSize: 18,
            color: 'rgba(255,255,255,0.6)',
          }}
        >
          <span>2,5 min per hoesje</span>
          <span>•</span>
          <span>150+ modellen</span>
          <span>•</span>
          <span>Heel Nederland</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
