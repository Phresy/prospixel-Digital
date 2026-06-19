import { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  dark?: boolean
}

export function Section({ children, className = '', dark = false }: SectionProps) {
  return (
    <div className={cn(dark && 'bg-surface-high', className)}>
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        {children}
      </section>
    </div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="section-label">
      {children}
    </div>
  )
}