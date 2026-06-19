'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Icon } from '@/components/ui/Icons'
import { SERVICES } from '@/lib/constants'
import Link from 'next/link'

// Separate component that uses useSearchParams
function ContactFormContent() {
  const searchParams = useSearchParams()
  
  // Get all parameters from URL
  const source = searchParams.get('source')
  const inquiry = searchParams.get('inquiry')
  const plan = searchParams.get('plan')
  const service = searchParams.get('service')
  const price = searchParams.get('price')
  const billing = searchParams.get('billing')
  const category = searchParams.get('category')
  
  // Determine the message based on inquiry type
  const getInitialMessage = () => {
    if (inquiry === 'consultation') {
      return "I'd like to schedule a consultation to discuss my business needs. Please let me know your available time slots."
    }
    if (inquiry === 'quote') {
      return "I'm interested in getting a quote for your services. Please send me more information about pricing and packages."
    }
    if (plan) {
      return `I'm interested in the ${plan} plan${price ? ` (${price}/${billing === 'yearly' ? 'year' : 'month'})` : ''} from the ${category || service || ''} category. Please send me more information and next steps.`
    }
    if (service) {
      return `I'm interested in your ${service} services. Please send me more information and a quote.`
    }
    return ""
  }

  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    company: "", 
    service: service || "", 
    message: getInitialMessage()
  })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const whatsappNumber = "233545065289"
  const whatsappMessage = "Hello Prospixel Digital! I'm interested in your services and would like to learn more."
  
  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
  }

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.")
      return
    }

    setLoading(true)
    setError("")
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          source,
          inquiry,
          plan,
          category
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSent(true)
        setForm({ name: "", email: "", company: "", service: "", message: "" })
        setTimeout(() => setSent(false), 4000)
      } else {
        setError(data.error || "Failed to send message. Please try again.")
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  // Get banner message based on inquiry
  const getBannerMessage = () => {
    if (plan) {
      return `You're interested in the ${plan} plan${price ? ` (${price})` : ''}. Fill out the form below and we'll get back to you shortly!`
    }
    if (inquiry === 'consultation') {
      return "You're requesting a business consultation. Fill out the form below and we'll schedule a call within 24 hours!"
    }
    if (inquiry === 'quote') {
      return "You're requesting a quote. Fill out the form below and we'll send you a detailed proposal within 48 hours!"
    }
    return null
  }

  const bannerMessage = getBannerMessage()

  return (
    <>
      {/* Banner for returning users */}
      {bannerMessage && (
        <div className="bg-primary/10 border-b border-primary/20 px-6 py-3 text-center">
          <div className="max-w-7xl mx-auto">
            <p className="text-sm text-text">
              {bannerMessage}
            </p>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-bg via-surface to-[#e6e7e9] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Get In Touch</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Let's Build Something <span className="gradient-text">Great Together</span>
        </h1>
        <p className="text-text-muted max-w-md mx-auto text-sm md:text-base">
          {plan 
            ? `Tell us more about your interest in the ${plan} plan` 
            : inquiry === 'consultation'
            ? "Schedule a consultation with our experts"
            : inquiry === 'quote'
            ? "Get a custom quote for your business needs"
            : "Tell us about your project and we'll get back to you within one business day."}
        </p>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl mb-6">Contact Information</h2>
            {[
              { icon: "mail", label: "Email", value: "info@prospixel.digital" },
              { icon: "phone", label: "Phone", value: "+233 54 5065289" },
              { icon: "map", label: "Address", value: "Airport City, Accra, Ghana" },
              { icon: "clock", label: "Business Hours", value: "Mon–Fri 8AM–6PM GMT" },
            ].map((c, i) => (
              <div key={i} className="flex gap-3.5 mb-6">
                <div className="w-10.5 h-10.5 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon name={c.icon} size={18} color="#2563EB" />
                </div>
                <div>
                  <div className="text-xs text-text-muted font-semibold tracking-wide uppercase mb-1">{c.label}</div>
                  <div className="text-sm text-text">{c.value}</div>
                </div>
              </div>
            ))}

            <div className="glass p-5 rounded-xl mt-4">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm text-text font-medium">WhatsApp Available</span>
              </div>
              <p className="text-text-muted text-xs leading-relaxed">Reach us instantly on WhatsApp for quick questions and project inquiries.</p>
              <button 
                onClick={handleWhatsApp}
                className="mt-3.5 bg-[#25D366] hover:bg-[#20b858] transition-all text-white py-2.5 px-5 rounded-lg text-xs font-semibold cursor-pointer w-full flex items-center justify-center gap-2"
              >
                <Icon name="phone" size={14} color="white" />
                Chat on WhatsApp
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass p-8 md:p-10 rounded-xl">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                  <Icon name="check" size={28} color="#10B981" />
                </div>
                <h3 className="text-xl mb-2.5">Message Sent!</h3>
                <p className="text-text-muted mb-4">We'll get back to you within one business day.</p>
                <Link href="/" className="text-primary text-sm hover:underline">← Return to Home</Link>
              </div>
            ) : (
              <>
                <h2 className="text-xl mb-7">Send Us a Message</h2>
                {error && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 text-sm">
                    {error}
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs text-text-muted font-semibold tracking-wide uppercase block mb-2">Full Name *</label>
                    <input 
                      value={form.name} 
                      onChange={e => setForm({ ...form, name: e.target.value })} 
                      placeholder="Your full name"
                      className="w-full px-3.5 py-3 bg-white/5 border border-border rounded-lg text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted font-semibold tracking-wide uppercase block mb-2">Email Address *</label>
                    <input 
                      value={form.email} 
                      onChange={e => setForm({ ...form, email: e.target.value })} 
                      placeholder="your@email.com"
                      type="email"
                      className="w-full px-3.5 py-3 bg-white/5 border border-border rounded-lg text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors" 
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="text-xs text-text-muted font-semibold tracking-wide uppercase block mb-2">Company</label>
                  <input 
                    value={form.company} 
                    onChange={e => setForm({ ...form, company: e.target.value })} 
                    placeholder="Your company name"
                    className="w-full px-3.5 py-3 bg-white/5 border border-border rounded-lg text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors" 
                  />
                </div>
                <div className="mb-4">
                  <label className="text-xs text-text-muted font-semibold tracking-wide uppercase block mb-2">Service Interested In</label>
                  <select 
                    value={form.service} 
                    onChange={e => setForm({ ...form, service: e.target.value })}
                    className="w-full px-3.5 py-3 bg-surface border border-border rounded-lg text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div className="mb-6">
                  <label className="text-xs text-text-muted font-semibold tracking-wide uppercase block mb-2">Project Details *</label>
                  <textarea 
                    value={form.message} 
                    onChange={e => setForm({ ...form, message: e.target.value })} 
                    placeholder="Tell us about your project, goals, and timeline..."
                    rows={4} 
                    className="w-full px-3.5 py-3 bg-white/5 border border-border rounded-lg text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors resize-vertical" 
                  />
                </div>
                <button 
                  onClick={submit}
                  disabled={loading}
                  className="w-full py-3.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

// Loading fallback component
function ContactFormLoading() {
  return (
    <div className="glass p-8 md:p-10 rounded-xl">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-48 mb-7"></div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="h-12 bg-gray-200 rounded"></div>
          <div className="h-12 bg-gray-200 rounded"></div>
        </div>
        <div className="h-12 bg-gray-200 rounded mb-4"></div>
        <div className="h-12 bg-gray-200 rounded mb-4"></div>
        <div className="h-32 bg-gray-200 rounded mb-6"></div>
        <div className="h-14 bg-gray-200 rounded"></div>
      </div>
    </div>
  )
}

// Main page component with Suspense
export default function ContactPage() {
  return (
    <div className="pt-[70px]">
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex gap-3.5">
                    <div className="w-10.5 h-10.5 rounded-xl bg-gray-200"></div>
                    <div className="flex-1">
                      <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-40"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <ContactFormLoading />
          </div>
        </div>
      }>
        <ContactFormContent />
      </Suspense>
    </div>
  )
}