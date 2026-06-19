'use client'

import Link from 'next/link'
import { Icon } from '../ui/Icons'
import { SERVICES } from '../../lib/constants'

export default function ServicesSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
      <div className="text-center mb-14">
        <div className="section-label inline-flex">
          <Icon name="layers" size={12} color="#06B6D4" />
          What We Build
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
          Enterprise-Grade <span className="gradient-text">Services</span>
        </h2>
        <p className="text-text-muted max-w-md mx-auto text-sm md:text-base">
          Full-spectrum technology services designed to modernize operations and accelerate business growth.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <div key={i} className="glass glass-hover card-glow p-7 rounded-xl transition-all duration-300 cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center mb-5">
              <Icon name={s.icon} size={22} color="#06B6D4" />
            </div>
            <h3 className="text-base mb-2.5 font-bold">{s.title}</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
            <Link href="/services" className="text-accent text-xs font-semibold flex items-center gap-1.5 hover:gap-2 transition-all">
              Learn More <Icon name="arrow" size={14} color="#06B6D4" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}