'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '../../lib/utils'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export function Button({ 
  children, 
  variant = 'primary', 
  href, 
  onClick, 
  className = '', 
  type = 'button',
  disabled = false
}: ButtonProps) {
  const baseClasses = cn(
    'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 inline-flex items-center justify-center',
    variant === 'primary' && 'btn-primary',
    variant === 'outline' && 'btn-outline',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        <span>{children}</span>
      </Link>
    )
  }

  return (
    <button 
      onClick={onClick} 
      className={baseClasses} 
      type={type}
      disabled={disabled}
    >
      <span>{children}</span>
    </button>
  )
}