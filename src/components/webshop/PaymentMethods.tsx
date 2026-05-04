'use client'

interface PaymentMethodsProps {
  size?: 'sm' | 'md'
  className?: string
  showLabel?: boolean
}

const methods = [
  {
    name: 'iDEAL',
    color: '#CC0066',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#fff" />
        <circle cx="20" cy="17" r="8" fill="#CC0066" />
        <path d="M16 17h8M20 13v8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <rect x="12" y="28" width="16" height="3" rx="1.5" fill="#CC0066" />
      </svg>
    ),
  },
  {
    name: 'PayPal',
    color: '#003087',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#fff" />
        <path d="M15 32l1.5-9.5h3.5c4 0 7-3 7.5-7s-2-5-6-5h-6L12 30h3z" fill="#003087" />
        <path d="M17 30l1.5-9.5h3.5c4 0 7-3 7.5-7" stroke="#0070E0" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    name: 'Visa',
    color: '#1A1F71',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#fff" />
        <path d="M6 12h28v16H6z" fill="#1A1F71" rx="2" />
        <text x="20" y="23" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700" fontStyle="italic">VISA</text>
      </svg>
    ),
  },
  {
    name: 'Mastercard',
    color: '#EB001B',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#fff" />
        <circle cx="16" cy="20" r="8" fill="#EB001B" />
        <circle cx="24" cy="20" r="8" fill="#F79E1B" />
        <path d="M20 14a8 8 0 010 12 8 8 0 000-12z" fill="#FF5F00" />
      </svg>
    ),
  },
  {
    name: 'Apple Pay',
    color: '#000',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#000" />
        <path d="M12.5 16c.7-.9 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.6-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.9-1.4z" fill="#fff" />
        <path d="M13.5 16.8c-1.6-.1-3 .9-3.7.9s-2-.9-3.2-.9c-1.7 0-3.2 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2-.1 1.7-.8 3.1-.8s1.9.8 3.2.7c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-3.8s2.1-3.5 2.2-3.5c-1.2-1.8-3.1-2-3.5-2.1z" fill="#fff" transform="translate(10 2) scale(.7)" />
        <text x="24" y="25" fill="#fff" fontSize="7" fontWeight="600">Pay</text>
      </svg>
    ),
  },
  {
    name: 'Bancontact',
    color: '#005498',
    svg: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="6" fill="#fff" />
        <rect x="6" y="10" width="28" height="20" rx="3" fill="#005498" />
        <circle cx="16" cy="20" r="5" fill="#FFD800" />
        <circle cx="24" cy="20" r="5" fill="#005498" stroke="#FFD800" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function PaymentMethods({ size = 'md', className = '', showLabel = true }: PaymentMethodsProps) {
  const iconSize = size === 'sm' ? 32 : 40

  return (
    <div className={className}>
      {showLabel && (
        <p className="text-xs text-gray-500 mb-2">Veilig betalen met</p>
      )}
      <div className="flex flex-wrap gap-2 items-center">
        {methods.map((m) => (
          <div
            key={m.name}
            title={m.name}
            className="rounded-md border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors"
            style={{ width: iconSize, height: iconSize }}
          >
            {m.svg}
          </div>
        ))}
      </div>
    </div>
  )
}

export function PaymentMethodsInline({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {methods.slice(0, 4).map((m) => (
        <div
          key={m.name}
          title={m.name}
          className="rounded border border-gray-200 overflow-hidden"
          style={{ width: 28, height: 28 }}
        >
          {m.svg}
        </div>
      ))}
      <span className="text-xs text-gray-400">+{methods.length - 4}</span>
    </div>
  )
}
