'use client'

import Link from 'next/link'
import { Icon } from '../ui/Icons'
import { REVENUE_SERVICES } from '../../lib/constants'

export default function RevenueServices() {
  return (
    <div className="bg-surface-high">
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="text-center mb-14">
          <div className="section-label inline-flex">
            <Icon name="trending" size={12} color="#06B6D4" />
            Recurring Services
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Subscription & <span className="gradient-text">Managed Plans</span>
          </h2>
          <p className="text-text-muted max-w-md mx-auto text-sm md:text-base">
            Predictable monthly billing. Enterprise-grade services. Scale as you grow.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVENUE_SERVICES.map((s, i) => (
            <div key={i} className="glass glass-hover card-glow p-6 rounded-xl transition-all duration-300 cursor-pointer relative">
              {s.badge && (
                <span className="tag absolute top-4 right-4 bg-primary/20 border border-primary/35 text-accent text-[10px]">
                  {s.badge}
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                <Icon name={s.icon} size={20} color="#06B6D4" />
              </div>
              <h3 className="text-sm mb-2 font-semibold">{s.title}</h3>
              <p className="text-text-muted text-xs leading-relaxed mb-3.5">{s.desc}</p>
              <div className="text-base font-bold text-accent font-syne mb-3.5">{s.price}</div>
              <Link href="/pricing" className="inline-block border border-accent/25 text-accent text-xs font-semibold px-4 py-2 rounded-lg hover:bg-accent/10 transition-all">
                View Plans
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}