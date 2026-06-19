import { Icon } from '../ui/Icons'
import { SAAS_PRODUCTS } from '../../lib/constants'

export default function SaasProducts() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
      <div className="text-center mb-14">
        <div className="section-label inline-flex">
          <Icon name="zap" size={12} color="#06B6D4" />
          SaaS Portfolio
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
          Featured <span className="gradient-text">SaaS Products</span>
        </h2>
        <p className="text-text-muted max-w-md mx-auto text-sm md:text-base">
          Our in-house software products solving real-world challenges across industries.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SAAS_PRODUCTS.map((p, i) => (
          <div key={i} className="glass card-glow p-7 rounded-xl relative overflow-hidden transition-all duration-300">
            <div className="absolute -top-8 -right-8 w-30 h-30 rounded-full" style={{ background: `${p.color}10` }} />
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${p.color}20`, border: `1.5px solid ${p.color}40` }}>
                <span className="font-syne font-extrabold text-sm" style={{ color: p.color }}>{p.initial}</span>
              </div>
              <div>
                <div className="text-sm font-bold font-syne">{p.name}</div>
                <span className="tag inline-flex mt-1 text-[10px]" style={{ background: `${p.color}15`, border: `1px solid ${p.color}30`, color: p.color }}>
                  Coming Soon
                </span>
              </div>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}