'use client'

import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { INDUSTRIES } from '@/lib/constants'
import { Section } from '@/components/ui/Section'

export default function SolutionsPage() {
  const industries = [
    { icon: "building", label: "Education", color: "#3B82F6", desc: "Campus management systems, LMS platforms, student portals, and e-learning solutions for institutions of all sizes." },
    { icon: "heart", label: "Healthcare", color: "#10B981", desc: "Patient management systems, telemedicine platforms, medical record digitization, and health information systems." },
    { icon: "layers", label: "Construction", color: "#F59E0B", desc: "Project management software, contractor coordination platforms, budgeting tools, and safety compliance systems." },
    { icon: "trending", label: "Finance", color: "#06B6D4", desc: "Fintech applications, accounting systems, payment processing platforms, and financial reporting dashboards." },
    { icon: "globe", label: "Retail", color: "#8B5CF6", desc: "E-commerce platforms, POS systems, inventory management, loyalty programs, and omnichannel retail solutions." },
    { icon: "server", label: "Logistics", color: "#EF4444", desc: "Fleet management systems, route optimization tools, warehouse management, and supply chain visibility platforms." },
    { icon: "briefcase", label: "Government", color: "#2563EB", desc: "e-Government portals, document management systems, public service platforms, and civic engagement tools." },
    { icon: "users", label: "NGOs", color: "#F97316", desc: "Donor management platforms, volunteer coordination systems, impact reporting tools, and grant management software." },
  ]

  // Function to generate contact URL with industry parameters
  const getContactUrl = (industryLabel: string) => {
    const params = new URLSearchParams()
    params.set('source', 'solutions')
    params.set('inquiry', 'industry-solution')
    params.set('industry', industryLabel.toLowerCase())
    params.set('service', `${industryLabel} Solutions`)
    return `/contact?${params.toString()}`
  }

  return (
    <div className="pt-17.5">
      {/* Hero Section */}
      <div className="bg-linear-to-br from-bg via-surface to-[#f0f0f1] px-6 py-20 md:py-24 text-center border-b border-border">
        <div className="section-label inline-flex mx-auto">
          <Icon name="target" size={12} color="#06B6D4" />
          Industry Solutions
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Solutions Built for <span className="gradient-text">Your Industry</span>
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Deep domain expertise across 8+ critical sectors means we build solutions that actually solve your industry's unique challenges.
        </p>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {industries.map((ind, i) => (
            <div 
              key={i} 
              className="group glass glass-hover p-8 rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-1" 
              style={{ borderLeft: `3px solid ${ind.color}40` }}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-105" style={{ background: `${ind.color}15`, border: `1px solid ${ind.color}30` }}>
                <Icon name={ind.icon} size={26} color={ind.color} />
              </div>
              <h3 className="text-lg font-bold mb-2.5" style={{ color: ind.color }}>{ind.label}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-5">{ind.desc}</p>
              
              {/* Key Solutions Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {ind.label === "Education" && (
                  <>
                    <span className="tag bg-primary/10 text-primary text-xs">LMS</span>
                    <span className="tag bg-primary/10 text-primary text-xs">Student Portal</span>
                    <span className="tag bg-primary/10 text-primary text-xs">Fee Management</span>
                  </>
                )}
                {ind.label === "Healthcare" && (
                  <>
                    <span className="tag bg-emerald-500/10 text-emerald-500 text-xs">EMR/EHR</span>
                    <span className="tag bg-emerald-500/10 text-emerald-500 text-xs">Telemedicine</span>
                    <span className="tag bg-emerald-500/10 text-emerald-500 text-xs">Patient Portal</span>
                  </>
                )}
                {ind.label === "Finance" && (
                  <>
                    <span className="tag bg-cyan-500/10 text-cyan-500 text-xs">Fintech</span>
                    <span className="tag bg-cyan-500/10 text-cyan-500 text-xs">Accounting</span>
                    <span className="tag bg-cyan-500/10 text-cyan-500 text-xs">Payment Gateway</span>
                  </>
                )}
                {/* Add more industry tags as needed */}
              </div>
              
              <Link 
                href={getContactUrl(ind.label)} 
                className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3" 
                style={{ color: ind.color }}
              >
                Learn More About {ind.label} Solutions
                <Icon name="arrow" size={14} color={ind.color} />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="glass p-10 rounded-2xl max-w-3xl mx-auto">
            <Icon name="zap" size={32} color="#06B6D4" className="mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-text mb-3">Don't See Your Industry?</h3>
            <p className="text-text-muted text-sm mb-6">
              We work with businesses across all sectors. Contact us to discuss your specific industry needs.
            </p>
            <Link 
              href="/contact?source=solutions&inquiry=custom-industry" 
              className="btn-primary px-8 py-3 rounded-xl text-sm inline-flex items-center gap-2"
            >
              Discuss Your Industry
              <Icon name="arrow" size={14} color="white" />
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold gradient-text">8+</div>
              <div className="text-text-muted text-sm mt-1">Industries Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">200+</div>
              <div className="text-text-muted text-sm mt-1">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">95%</div>
              <div className="text-text-muted text-sm mt-1">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">24/7</div>
              <div className="text-text-muted text-sm mt-1">Support Available</div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}