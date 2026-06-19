'use client'

import { useState, useEffect } from 'react'
import { Icon } from '../ui/Icons'
import { TESTIMONIALS } from '../../lib/constants'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  
  useEffect(() => {
    const timer = setInterval(() => setActive(a => (a + 1) % TESTIMONIALS.length), 5000)
    return () => clearInterval(timer)
  }, [])
  
  const t = TESTIMONIALS[active]
  
  return (
    <div className="bg-surface-high">
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24 text-center">
        <div className="section-label inline-flex">
          <Icon name="star" size={12} color="#06B6D4" />
          Client Stories
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl mb-12">
          What Our <span className="gradient-text">Clients Say</span>
        </h2>
        <div className="glass max-w-2xl mx-auto p-8 md:p-12 rounded-xl relative">
          <div className="flex gap-1 justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Icon key={i} name="star" size={18} color="#F59E0B" />
            ))}
          </div>
          <p className="text-base md:text-lg leading-relaxed text-text mb-8 italic">
            "{t.quote}"
          </p>
          <div className="flex items-center gap-3.5 justify-center">
            <div className="w-11.5 h-11.5 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center">
              <span className="font-syne font-bold text-white text-sm">{t.avatar}</span>
            </div>
            <div className="text-left">
              <div className="font-bold text-sm">{t.name}</div>
              <div className="text-text-muted text-xs">{t.role}</div>
            </div>
          </div>
        </div>
        <div className="flex gap-2 justify-center mt-7">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 h-2 rounded-full ${
                i === active ? 'w-6 bg-primary' : 'w-2 bg-primary/20'
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  )
}