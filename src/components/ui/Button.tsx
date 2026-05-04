'use client'

import { forwardRef } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'whatsapp' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  children: React.ReactNode
}

const variants = {
  primary: 'bg-cta-gradient text-white shadow-lg shadow-brand-pink-500/25 hover:shadow-xl hover:shadow-brand-pink-500/40 hover:scale-105',
  secondary: 'bg-brand-purple-600 text-white hover:bg-brand-purple-700 hover:scale-105',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#20BD5A] hover:scale-105',
  ghost: 'bg-transparent text-brand-purple-600 hover:bg-brand-purple-50',
  outline: 'border-2 border-brand-purple-600 text-brand-purple-600 hover:bg-brand-purple-600 hover:text-white',
}

const sizes = {
  sm: 'px-4 py-2.5 text-sm min-h-[44px]',
  md: 'px-6 py-3 text-base min-h-[44px]',
  lg: 'px-8 py-4 text-lg min-h-[48px]',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, className = '', children, ...props }, ref) => {
    const classes = `inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`

    if (href) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
