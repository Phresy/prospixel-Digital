'use client'

import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { SERVICES } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'

export default function ServicesPage() {
  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#f8f8f9] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Our Services</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          End-to-End <span className="gradient-text">Technology Services</span>
        </h1>
        <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          From ideation to deployment and ongoing managed services — we cover the full technology lifecycle for your business.
        </p>
      </div>

      {SERVICES.map((s, i) => (
        <div key={i} className={i % 2 === 0 ? '' : 'bg-surface-high'}>
          <Section>
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div className={i % 2 === 0 ? 'order-1' : 'order-1 lg:order-2'}>
                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center mb-5">
                  <Icon name={s.icon} size={26} color="white" />
                </div>
                <h2 className="text-3xl md:text-4xl mb-3.5">{s.title}</h2>
                <p className="text-text-muted leading-relaxed text-sm md:text-base mb-6">{s.desc}</p>
                <div className="flex flex-col gap-2.5 mb-7">
                  {["Discovery & Planning", "Design & Prototyping", "Development & Testing", "Deployment & Support"].map((step, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <span className="w-5.5 h-5.5 rounded-full bg-primary/15 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">{j + 1}</span>
                      <span className="text-text-muted text-sm">{step}</span>
                    </div>
                  ))}
                </div>
                <Button href="/contact" variant="primary" className="px-7 py-3 rounded-xl text-sm">
                  Get a Quote
                </Button>
              </div>
              <div className={i % 2 === 0 ? 'order-2' : 'order-2 lg:order-1'}>
                <div className="glass p-8 rounded-xl min-h-60 flex flex-col gap-3.5">
                  <div className="text-xs text-text-muted mb-2 font-semibold tracking-wide uppercase">Key Benefits</div>
                  {["Reduced operational costs", "Faster time-to-market", "Scalable architecture", "Enterprise-grade quality", "Ongoing technical support"].map((b, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <Icon name="check" size={16} color="#06B6D4" />
                      <span className="text-text text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        </div>
      ))}
    </div>
  )
}