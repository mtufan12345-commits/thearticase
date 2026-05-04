interface BadgeProps {
  children: React.ReactNode
  variant?: 'purple' | 'pink' | 'green' | 'gray'
  className?: string
}

const variants = {
  purple: 'bg-brand-purple-100 text-brand-purple-600',
  pink: 'bg-brand-pink-100 text-brand-pink-600',
  green: 'bg-green-100 text-green-700',
  gray: 'bg-gray-100 text-gray-600',
}

export default function Badge({ children, variant = 'purple', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
