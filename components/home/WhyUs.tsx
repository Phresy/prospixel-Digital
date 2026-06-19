import { Icon } from '../ui/Icons'
import { WHY_ITEMS } from '../../lib/constants'

export default function WhyUs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="section-label">
            <Icon name="target" size={12} color="#06B6D4" />
            Why Prospixel
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-5">
            The Technology Partner <span className="gradient-text">Built for Growth</span>
          </h2>
          <p className="text-text-muted leading-relaxed text-sm md:text-base mb-8">
            We combine deep technical expertise with business acumen to deliver technology solutions that drive measurable outcomes — not just functional software.
          </p>
          <div className="flex flex-col gap-3.5">
            {["ISO-aligned security practices", "Agile delivery with weekly sprints", "Dedicated account managers", "Post-deployment support included"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5.5 h-5.5 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
                  <Icon name="check" size={12} color="#06B6D4" />
                </div>
                <span className="text-text-muted text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {WHY_ITEMS.map((item, i) => (
            <div key={i} className="glass p-5 rounded-xl transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center mb-3.5">
                <Icon name={item.icon} size={18} color="#2563EB" />
              </div>
              <h4 className="text-sm mb-1.5 font-bold">{item.title}</h4>
              <p className="text-text-muted text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}