'use client'

import Link from 'next/link'
import { Icon } from '../ui/Icons'
import { INDUSTRIES } from '../../lib/constants'

export default function SolutionsSection() {
  return (
    <div className="bg-surface-high">
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="text-center mb-14">
          <div className="section-label inline-flex">
            <Icon name="target" size={12} color="#06B6D4" />
            Industry Solutions
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Tailored for Your <span className="gradient-text">Industry</span>
          </h2>
          <p className="text-text-muted max-w-md mx-auto text-sm md:text-base">
            Deep domain expertise across critical sectors means we deliver solutions that actually work in your context.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <Link href="/solutions" key={i}>
              <div className="glass glass-hover p-7 rounded-xl text-center cursor-pointer transition-all duration-300">
                <div className="w-13 h-13 rounded-xl mx-auto mb-3.5 flex items-center justify-center" style={{ background: `${ind.color}18`, border: `1px solid ${ind.color}30` }}>
                  <Icon name={ind.icon} size={24} color={ind.color} />
                </div>
                <div className="text-sm font-semibold">{ind.label}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}