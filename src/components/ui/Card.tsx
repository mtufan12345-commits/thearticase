interface CardProps {
  children: React.ReactNode
  className?: string
  glass?: boolean
  hover?: boolean
}

export default function Card({ children, className = '', glass, hover }: CardProps) {
  return (
    <div className={`rounded-2xl ${glass ? 'glass-card' : 'bg-white shadow-lg border border-gray-100'} ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''} ${className}`}>
      {children}
    </div>
  )
}
