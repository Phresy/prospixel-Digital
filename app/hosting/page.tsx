import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

const plans = [
  { name: "Shared Hosting", icon: "server", plans: ["Starter - GH₵ 49/mo", "Business - GH₵ 99/mo", "Premium - GH₵ 179/mo"], desc: "Perfect for small businesses and personal websites with shared resources." },
  { name: "VPS Hosting", icon: "cpu", plans: ["Basic VPS - GH₵ 299/mo", "Pro VPS - GH₵ 599/mo", "Power VPS - GH₵ 999/mo"], desc: "Dedicated virtual resources for growing applications and development teams." },
  { name: "Business Hosting", icon: "building", plans: ["Business 1 - GH₵ 499/mo", "Business 2 - GH₵ 899/mo", "Business 3 - GH₵ 1499/mo"], desc: "High-performance hosting engineered for business-critical applications." },
  { name: "Email Hosting", icon: "mail", plans: ["5 mailboxes - GH₵ 79/mo", "25 mailboxes - GH₵ 149/mo", "Unlimited - GH₵ 299/mo"], desc: "Professional business email with spam protection and collaboration tools." },
]

export default function HostingPage() {
  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#f0f0f1] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Web Hosting</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Fast, Reliable <span className="gradient-text">Hosting Solutions</span>
        </h1>
        <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base leading-relaxed">99.9% uptime guaranteed. Ghana-optimized CDN. Free SSL. Daily backups.</p>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-5">
          {plans.map((p, i) => (
            <div key={i} className="glass glass-hover card-glow p-8 rounded-xl transition-all duration-300">
              <div className="w-13 h-13 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center mb-5">
                <Icon name={p.icon} size={24} color="white" />
              </div>
              <h3 className="text-lg mb-2.5">{p.name}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-5">{p.desc}</p>
              <div className="flex flex-col gap-2.5 mb-6">
                {p.plans.map((pl, j) => (
                  <div key={j} className="flex items-center gap-2.5">
                    <Icon name="check" size={14} color="#06B6D4" />
                    <span className="text-text text-sm">{pl}</span>
                  </div>
                ))}
              </div>
              <Button href="/contact" variant="primary" className="w-full py-3 rounded-lg text-sm">
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}