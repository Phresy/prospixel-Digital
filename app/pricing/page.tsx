'use client'

import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icons'
import { PRICING_PLANS } from '@/lib/constants'

export default function PricingPage() {
  const [category, setCategory] = useState<keyof typeof PRICING_PLANS>("Website")
  const [yearly, setYearly] = useState(false)

  // Professional service categories with descriptions - UPDATED with all categories
  const categories: Record<string, { name: string; icon: string; description: string }> = {
    Website: { 
      name: "Web Development", 
      icon: "globe", 
      description: "Custom websites and web applications tailored to your brand" 
    },
    "Managed IT": { 
      name: "Managed IT Services", 
      icon: "shield", 
      description: "Comprehensive IT management and support for your business" 
    },
    Hosting: { 
      name: "Web Hosting", 
      icon: "cloud", 
      description: "Fast, secure, and reliable hosting solutions" 
    },
    "Cloud Services": { 
      name: "Cloud Services", 
      icon: "cloud", 
      description: "Scalable cloud infrastructure and migration solutions" 
    },
    "Digital Marketing": { 
      name: "Digital Marketing", 
      icon: "megaphone", 
      description: "Grow your online presence with data-driven marketing" 
    },
    Cybersecurity: { 
      name: "Cybersecurity", 
      icon: "shield", 
      description: "Protect your business with enterprise-grade security" 
    },
    "AI Solutions": { 
      name: "AI Solutions", 
      icon: "cpu", 
      description: "Leverage artificial intelligence for business automation" 
    },
  }

  // Function to generate contact URL with plan parameters
  const getContactUrl = (planName: string, planPrice: number, isYearly: boolean) => {
    const params = new URLSearchParams()
    params.set('plan', planName)
    params.set('service', categories[category]?.name || category)
    params.set('price', `GH₵${planPrice.toLocaleString()}`)
    params.set('billing', isYearly ? 'yearly' : 'monthly')
    params.set('category', category)
    params.set('source', 'pricing')
    return `/contact?${params.toString()}`
  }

  return (
    <div className="pt-17.5">
      {/* Hero Section */}
      <div className="bg-linear-to-br from-bg via-surface to-[#f7f8f9] px-6 py-20 md:py-24 text-center border-b border-border">
        <div className="section-label inline-flex mx-auto">
          <Icon name="star" size={12} color="#06B6D4" />
          Transparent Pricing
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Simple, <span className="gradient-text">Honest Pricing</span>
        </h1>
        <p className="text-text-muted max-w-2xl mx-auto text-base leading-relaxed">
          No hidden fees. No surprises. Pick the plan that fits your business needs.
          <br />
          All plans include free consultation and onboarding support.
        </p>
      </div>

      <Section>
        {/* Category Tabs - Scrollable on mobile */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-2">
          <div className="inline-flex bg-surface-high rounded-xl p-1 border border-border gap-1">
            {Object.keys(PRICING_PLANS).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat as keyof typeof PRICING_PLANS)}
                className={`px-4 md:px-6 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  category === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <Icon 
                  name={categories[cat]?.icon || "code"} 
                  size={16} 
                  color={category === cat ? "white" : "currentColor"} 
                />
                {categories[cat]?.name || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Category Description */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <p className="text-text-muted text-sm">
            {categories[category]?.description || "Choose the perfect plan for your business needs"}
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!yearly ? 'text-text' : 'text-text-muted'}`}>
            Monthly Billing
          </span>
          <button 
            onClick={() => setYearly(!yearly)} 
            className="relative w-14 h-7 rounded-full transition-all duration-300 bg-primary/20 border border-primary/30"
          >
            <div 
              className={`absolute top-1 w-5 h-5 rounded-full bg-primary transition-all duration-300 ${
                yearly ? 'left-[calc(100%-1.25rem-0.25rem)]' : 'left-1'
              }`} 
            />
          </button>
          <span className={`text-sm font-medium flex items-center gap-2 ${yearly ? 'text-text' : 'text-text-muted'}`}>
            Yearly Billing
            <span className="text-emerald-500 text-xs font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {PRICING_PLANS[category]?.map((plan, i) => {
            const displayPrice = yearly ? plan.yearlyPrice : plan.price
            const contactUrl = getContactUrl(plan.name, displayPrice, yearly)
            
            return (
              <div
                key={i}
                className={`relative rounded-2xl transition-all duration-300 ${
                  plan.highlight 
                    ? 'bg-linear-to-br from-primary/5 via-accent/5 to-transparent border-2 border-primary/30 shadow-xl lg:scale-105' 
                    : 'bg-surface-high border border-border hover:border-primary/30 hover:shadow-lg'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="tag bg-primary text-white text-xs px-4 py-1.5 rounded-full shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  {/* Plan Name */}
                  <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-syne font-extrabold text-text">
                        GH₵{displayPrice.toLocaleString()}
                      </span>
                      <span className="text-text-muted text-sm">
                        {category === "Website" ? " one-time" : "/month"}
                      </span>
                    </div>
                    {yearly && category !== "Website" && (
                      <p className="text-emerald-500 text-xs mt-1">
                        Save GH₵{((plan.price - plan.yearlyPrice) * 12).toLocaleString()}/year
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon name="check" size={11} color="#06B6D4" />
                        </div>
                        <span className="text-text-muted text-sm leading-relaxed">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button with URL parameters */}
                  <Button 
                    href={contactUrl}
                    variant={plan.highlight ? 'primary' : 'outline'} 
                    className="w-full py-3 rounded-xl text-sm font-semibold"
                  >
                    {plan.highlight ? "Get Started Now" : "Choose Plan"}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Services Section */}
        <div className="mt-20 pt-8 border-t border-border">
          <div className="text-center mb-10">
            <div className="section-label inline-flex mx-auto">
              <Icon name="zap" size={12} color="#06B6D4" />
              Need Something Custom?
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text mt-4">
              Enterprise & Custom Solutions
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto mt-3">
              Don't see what you're looking for? We offer custom enterprise solutions 
              tailored to your specific business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass p-6 rounded-xl text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="cpu" size={22} color="#2563EB" />
              </div>
              <h3 className="font-semibold text-text mb-2">Custom Development</h3>
              <p className="text-text-muted text-sm">Tailored software solutions built for your unique needs</p>
            </div>
            
            <div className="glass p-6 rounded-xl text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="users" size={22} color="#2563EB" />
              </div>
              <h3 className="font-semibold text-text mb-2">Enterprise Package</h3>
              <p className="text-text-muted text-sm">Dedicated support and custom SLA for large organizations</p>
            </div>
            
            <div className="glass p-6 rounded-xl text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="headphones" size={22} color="#2563EB" />
              </div>
              <h3 className="font-semibold text-text mb-2">24/7 Premium Support</h3>
              <p className="text-text-muted text-sm">Priority support with guaranteed response times</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button href="/contact?source=pricing&inquiry=custom" variant="outline" className="px-8 py-3 rounded-xl">
              Contact Sales for Custom Quote
            </Button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 pt-8 border-t border-border">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">What's included in the setup?</h3>
              <p className="text-text-muted text-sm">All plans include free consultation, basic SEO setup, SSL certificate, and 30-day support.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">Can I upgrade my plan later?</h3>
              <p className="text-text-muted text-sm">Yes, you can upgrade or downgrade your plan at any time with no penalty fees.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">Do you offer refunds?</h3>
              <p className="text-text-muted text-sm">We offer a 14-day money-back guarantee for all hosting and managed IT plans.</p>
            </div>
            <div className="p-5 rounded-xl bg-surface-high/50">
              <h3 className="font-semibold text-text mb-2">Is training included?</h3>
              <p className="text-text-muted text-sm">Yes, we provide 2 hours of free training and documentation for all website plans.</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}