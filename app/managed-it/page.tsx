import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

const services = [
  { icon: "wifi", title: "Network Management", desc: "Complete network infrastructure management, monitoring, and optimization." },
  { icon: "shield", title: "Security Monitoring", desc: "24/7 SOC monitoring, threat detection, and incident response." },
  { icon: "server", title: "Infrastructure Management", desc: "Server management, patching, performance tuning, and capacity planning." },
  { icon: "cloud", title: "Cloud Operations", desc: "Multi-cloud management across AWS, Azure, and Google Cloud platforms." },
  { icon: "headphones", title: "Help Desk Services", desc: "Tier 1-3 technical support for your entire organization." },
]

export default function ManagedITPage() {
  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#f0f0f1] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Managed IT Services</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Your IT Department, <span className="gradient-text">Fully Managed</span>
        </h1>
        <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Let Prospixel handle your entire IT infrastructure while you focus on growing your business.
        </p>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div key={i} className="glass glass-hover card-glow p-8 rounded-xl transition-all duration-300">
              <div className="w-13 h-13 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center mb-5">
                <Icon name={s.icon} size={24} color="white" />
              </div>
              <h3 className="text-base mb-3">{s.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-14">
          <Button href="/pricing" variant="primary" className="px-9 py-3.5 rounded-xl text-sm">
            View Subscription Plans
          </Button>
        </div>
      </Section>
    </div>
  )
}