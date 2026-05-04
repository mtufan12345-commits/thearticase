'use client'

import { useEffect, useRef, useState } from 'react'

interface Phone3DProps {
  backImage?: string | null
  backGradient?: string | null
  size?: 'sm' | 'md' | 'lg'
  pauseOnHover?: boolean
  className?: string
}

export default function Phone3D({
  backImage,
  backGradient,
  size = 'md',
  pauseOnHover = true,
  className = '',
}: Phone3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  const sizes = {
    sm: { w: 80, h: 160, bezel: 4, radius: 12 },
    md: { w: 160, h: 320, bezel: 8, radius: 20 },
    lg: { w: 220, h: 440, bezel: 10, radius: 28 },
  }

  const s = sizes[size]

  return (
    <div
      ref={containerRef}
      className={`phone-3d-scene ${className}`}
      style={{
        perspective: '1200px',
        width: s.w,
        height: s.h,
      }}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      <div
        className="phone-3d-body"
        style={{
          width: s.w,
          height: s.h,
          position: 'relative',
          transformStyle: 'preserve-3d',
          animation: `phone-spin 6s linear infinite`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {/* Front face — phone screen showing homepage */}
        <div
          className="phone-3d-face phone-3d-front"
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            borderRadius: s.radius,
            overflow: 'hidden',
            border: `${s.bezel}px solid #1a1a1a`,
            background: '#000',
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)',
          }}
        >
          {/* Notch */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: s.w * 0.35,
              height: s.bezel + 6,
              background: '#1a1a1a',
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
              zIndex: 10,
            }}
          />
          {/* Screen content — mini homepage */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #1A0533 0%, #2D0A5E 40%, #6B21A8 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: size === 'sm' ? 6 : 12,
              gap: size === 'sm' ? 4 : 8,
            }}
          >
            {/* Logo area */}
            <div
              style={{
                fontSize: size === 'sm' ? 7 : size === 'md' ? 11 : 14,
                fontWeight: 800,
                color: 'white',
                textAlign: 'center',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              TheArtiCase
            </div>
            <div
              style={{
                fontSize: size === 'sm' ? 5 : size === 'md' ? 8 : 10,
                color: 'rgba(255,255,255,0.7)',
                textAlign: 'center',
                lineHeight: 1.3,
              }}
            >
              Custom Hoesjes
            </div>
            {/* Decorative elements */}
            <div style={{ display: 'flex', gap: size === 'sm' ? 3 : 6, marginTop: size === 'sm' ? 4 : 8 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: size === 'sm' ? 12 : size === 'md' ? 24 : 32,
                    height: size === 'sm' ? 16 : size === 'md' ? 32 : 44,
                    borderRadius: size === 'sm' ? 3 : 6,
                    background: i === 1
                      ? 'linear-gradient(135deg, #EC4899, #A855F7)'
                      : 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                />
              ))}
            </div>
            {/* CTA button */}
            <div
              style={{
                marginTop: size === 'sm' ? 4 : 8,
                padding: size === 'sm' ? '2px 8px' : '4px 16px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #EC4899, #6B21A8)',
                fontSize: size === 'sm' ? 5 : size === 'md' ? 7 : 9,
                color: 'white',
                fontWeight: 600,
              }}
            >
              Bestellen
            </div>
          </div>
        </div>

        {/* Back face — case design */}
        <div
          className="phone-3d-face phone-3d-back"
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: s.radius,
            overflow: 'hidden',
            border: `${s.bezel}px solid #2a2a2a`,
            boxShadow: '0 4px 30px rgba(0,0,0,0.2)',
          }}
        >
          {backImage ? (
            <img
              src={backImage}
              alt="Je hoesje design"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          ) : backGradient ? (
            <div
              className={`w-full h-full bg-gradient-to-br ${backGradient}`}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(145deg, #e8e8e8, #d0d0d0)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              {/* Camera bump */}
              <div
                style={{
                  position: 'absolute',
                  top: size === 'sm' ? 8 : 16,
                  left: size === 'sm' ? 8 : 16,
                  width: size === 'sm' ? 20 : size === 'md' ? 40 : 52,
                  height: size === 'sm' ? 20 : size === 'md' ? 40 : 52,
                  borderRadius: size === 'sm' ? 6 : 10,
                  background: '#333',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: size === 'sm' ? 2 : 3,
                  padding: size === 'sm' ? 3 : 5,
                  alignContent: 'start',
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: size === 'sm' ? 6 : size === 'md' ? 12 : 16,
                      height: size === 'sm' ? 6 : size === 'md' ? 12 : 16,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #111, #444)',
                      border: '1px solid #555',
                    }}
                  />
                ))}
              </div>
              {/* Brand text on back */}
              <div
                style={{
                  position: 'absolute',
                  bottom: size === 'sm' ? 10 : 20,
                  fontSize: size === 'sm' ? 6 : size === 'md' ? 9 : 12,
                  color: '#aaa',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                }}
              >
                Jouw Design Hier
              </div>
            </div>
          )}
          {/* Subtle TheArtiCase watermark on case */}
          {(backImage || backGradient) && (
            <div
              style={{
                position: 'absolute',
                bottom: size === 'sm' ? 6 : 12,
                left: 0,
                right: 0,
                textAlign: 'center',
                fontSize: size === 'sm' ? 5 : size === 'md' ? 7 : 9,
                color: 'rgba(255,255,255,0.6)',
                fontWeight: 600,
                textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                letterSpacing: '0.05em',
              }}
            >
              TheArtiCase
            </div>
          )}
        </div>

      </div>

      <style jsx>{`
        @keyframes phone-spin {
          0% {
            transform: rotateY(0deg);
          }
          100% {
            transform: rotateY(360deg);
          }
        }
      `}</style>
    </div>
  )
}
