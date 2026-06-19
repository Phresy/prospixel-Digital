import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

const solutions = [
  { icon: "cpu", title: "AI Chatbots", desc: "Intelligent conversational agents trained on your business data for customer support, lead qualification, and internal knowledge management.", benefits: ["24/7 Availability", "Instant Responses", "Cost Reduction"] },
  { icon: "smartphone", title: "WhatsApp Automation", desc: "Automated business communication workflows via WhatsApp Business API — order tracking, notifications, and customer support at scale.", benefits: ["2-Way Communication", "Rich Media Support", "Broadcast Messages"] },
  { icon: "headphones", title: "Customer Support Bots", desc: "24/7 AI-powered support agents that handle tier-1 queries, reducing support costs by up to 60% while improving response times.", benefits: ["60% Cost Reduction", "Faster Resolution", "Escalation Handling"] },
  { icon: "users", title: "AI Assistants", desc: "Custom GPT-powered assistants integrated into your existing systems — CRM, ERP, or internal knowledge bases.", benefits: ["Custom Training", "System Integration", "Role-Based Access"] },
  { icon: "target", title: "Lead Generation Bots", desc: "Intelligent lead qualification and nurturing bots that convert website visitors into qualified sales opportunities automatically.", benefits: ["24/7 Lead Capture", "Automated Qualification", "CRM Integration"] },
]

// New solutions to add
const additionalSolutions = [
  { icon: "bar-chart", title: "Predictive Analytics", desc: "Leverage machine learning to forecast trends, customer behavior, and business outcomes with high accuracy.", benefits: ["Data-Driven Decisions", "Trend Forecasting", "Risk Assessment"] },
  { icon: "database", title: "Document Processing", desc: "Automated extraction and processing of data from invoices, contracts, forms, and other documents using AI.", benefits: ["99% Accuracy", "Faster Processing", "Multi-Format Support"] },
]

export default function AIPage() {
  // Function to generate contact URL with AI solution parameters
  const getContactUrl = (solutionTitle: string) => {
    const params = new URLSearchParams()
    params.set('source', 'ai')
    params.set('inquiry', 'ai-solution')
    params.set('service', `${solutionTitle}`)
    params.set('solution', solutionTitle.toLowerCase().replace(/\s+/g, '-'))
    return `/contact?${params.toString()}`
  }

  return (
    <div className="pt-17.5">
      {/* Hero Section */}
      <div className="bg-linear-to-br from-bg via-surface to-[#f8f8fa] px-6 py-20 md:py-24 text-center border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.08),transparent_70%)]" />
        <div className="relative z-10">
          <div className="section-label inline-flex mx-auto">
            <Icon name="cpu" size={12} color="#06B6D4" />
            Artificial Intelligence
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
            AI-Powered <span className="gradient-text">Business Solutions</span>
          </h1>
          <p className="text-text-muted max-w-2xl mx-auto text-base leading-relaxed">
            Harness the power of large language models and machine learning to automate workflows, 
            enhance customer experiences, and drive business growth.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">99%</div>
              <div className="text-text-muted text-xs">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">60%</div>
              <div className="text-text-muted text-xs">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">24/7</div>
              <div className="text-text-muted text-xs">Availability</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">10x</div>
              <div className="text-text-muted text-xs">Faster Response</div>
            </div>
          </div>
        </div>
      </div>

      <Section>
        {/* Main Solutions Grid */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-text mb-3">
            Our <span className="gradient-text">AI Solutions</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Cutting-edge artificial intelligence tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((s, i) => (
            <div key={i} className="group glass card-glow glass-hover p-8 rounded-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-linear-to-br from-primary/20 to-accent/20 border border-accent/25 flex items-center justify-center mb-5 transition-transform group-hover:scale-105">
                <Icon name={s.icon} size={26} color="#06B6D4" />
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
              
              {/* Benefits Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {s.benefits.map((benefit, idx) => (
                  <span key={idx} className="tag bg-accent/10 text-accent text-xs">
                    {benefit}
                  </span>
                ))}
              </div>
              
              <Button 
                href={getContactUrl(s.title)} 
                variant="primary" 
                className="px-6 py-2.5 rounded-lg text-sm w-full sm:w-auto"
              >
                Get Consultation for {s.title}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Solutions Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-text mb-2">
              More <span className="gradient-text">AI Capabilities</span>
            </h2>
            <p className="text-text-muted text-sm">Explore our full range of AI services</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {additionalSolutions.map((s, i) => (
              <div key={i} className="glass p-6 rounded-xl hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name={s.icon} size={20} color="#2563EB" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-1">{s.title}</h3>
                    <p className="text-text-muted text-sm">{s.desc}</p>
                    <Link 
                      href={getContactUrl(s.title)} 
                      className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-2 hover:gap-2 transition-all"
                    >
                      Learn More <Icon name="arrow" size={12} color="#2563EB" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Integration Section */}
        <div className="mt-16 p-8 rounded-xl bg-linear-to-br from-primary/5 to-accent/5 border border-primary/20">
          <div className="text-center mb-6">
            <Icon name="layers" size={32} color="#06B6D4" className="mx-auto mb-3" />
            <h3 className="text-xl font-bold text-text">Seamless Integration</h3>
            <p className="text-text-muted text-sm max-w-2xl mx-auto">
              Our AI solutions integrate seamlessly with your existing tools and platforms
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {["CRM", "ERP", "Slack", "WhatsApp", "Email", "Website", "Mobile App", "Help Desk"].map((tool) => (
              <span key={tool} className="tag bg-white/10 border border-border text-text-muted text-sm px-4 py-2">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* ROI Calculator CTA */}
        <div className="mt-16 text-center">
          <div className="glass p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-text mb-2">Calculate Your AI ROI</h3>
            <p className="text-text-muted text-sm mb-4">
              See how much you could save with AI automation
            </p>
            <Button href="/contact?source=ai&inquiry=roi-calculation" variant="outline" className="px-6 py-2.5">
              Request ROI Analysis
            </Button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-text">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">How long does implementation take?</h3>
              <p className="text-text-muted text-sm">Most AI solutions can be deployed within 2-4 weeks, depending on complexity.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">Do you offer custom AI models?</h3>
              <p className="text-text-muted text-sm">Yes, we build custom models trained on your specific business data.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">What's the pricing model?</h3>
              <p className="text-text-muted text-sm">We offer flexible pricing including one-time deployment and monthly subscription options.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">Is my data secure?</h3>
              <p className="text-text-muted text-sm">Yes, we use enterprise-grade encryption and comply with data protection regulations.</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}