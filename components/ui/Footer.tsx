'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Icon } from './Icons'
import { SERVICES, INDUSTRIES, REVENUE_SERVICES } from '../../lib/constants'

export function Footer() {
  // Get top 6 services for footer
  const footerServices = SERVICES.slice(0, 6)
  
  // Get top 6 industries for footer
  const footerIndustries = INDUSTRIES.slice(0, 6)

 // Update the socialLinks array in Footer.tsx
const socialLinks = [
  { name: 'Twitter', icon: 'twitter', url: 'https://twitter.com/prospixel' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/company/prospixel' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/prospixel' },
  { name: 'Facebook', icon: 'facebook', url: 'https://facebook.com/prospixel' },
  { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/prospixel' },
  { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com/@prospixel' },
]
  return (
    <footer className="bg-surface-high border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-14">
          {/* Brand Column with Logo */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-md transition-transform group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="Prospixel Digital Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-syne font-extrabold text-text text-[15px] leading-tight">Prospixel Digital</div>
                <div className="text-[10px] text-text-muted tracking-widest font-medium">BUILDING DIGITAL SOLUTIONS FOR TOMORROW</div>
              </div>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Enterprise technology solutions helping African businesses compete and thrive in the digital economy.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 transition-all group"
                  aria-label={social.name}
                >
                  <Icon name={social.icon} size={15} color="#8899BB" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-[13px] font-bold text-text mb-5 tracking-[0.06em] uppercase">Services</h4>
            {footerServices.map((service) => (
              <Link 
                key={service.title} 
                href={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`} 
                className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform"
              >
                {service.title}
              </Link>
            ))}
            <Link href="/services" className="block text-accent text-sm mt-2 font-semibold hover:gap-2 transition-all hover:translate-x-1 transform items-center gap-1">
              All Services →
            </Link>
          </div>

          {/* Solutions/Industries Column */}
          <div>
            <h4 className="text-[13px] font-bold text-text mb-5 tracking-[0.06em] uppercase">Industries</h4>
            {footerIndustries.map((industry) => (
              <Link 
                key={industry.label} 
                href={`/solutions#${industry.label.toLowerCase()}`} 
                className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform"
              >
                {industry.label}
              </Link>
            ))}
            <Link href="/solutions" className="block text-accent text-sm mt-2 font-semibold hover:gap-2 transition-all hover:translate-x-1 transform items-center gap-1">
              All Solutions →
            </Link>
          </div>

          {/* Managed Services Column */}
          <div>
            <h4 className="text-[13px] font-bold text-text mb-5 tracking-[0.06em] uppercase">Managed Services</h4>
            {REVENUE_SERVICES.map((service) => (
              <Link 
                key={service.title} 
                href="/pricing" 
                className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform"
              >
                {service.title}
              </Link>
            ))}
          </div>

          {/* Company & Legal Column */}
          <div>
            <h4 className="text-[13px] font-bold text-text mb-5 tracking-[0.06em] uppercase">Company</h4>
            <Link href="/about" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              About Us
            </Link>
            <Link href="/careers" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Careers
            </Link>
            <Link href="/contact" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Contact
            </Link>
            <Link href="/blog" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Blog
            </Link>
            
            <h4 className="text-[13px] font-bold text-text mt-6 mb-5 tracking-[0.06em] uppercase">Legal</h4>
            <Link href="/privacy" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Privacy Policy
            </Link>
            <Link href="/terms" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Terms of Service
            </Link>
            <Link href="/cookies" className="block text-text-muted text-sm mb-2.5 hover:text-text transition-colors hover:translate-x-1 transform">
              Cookie Policy
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-5">
          <div className="text-text-muted text-xs">
            © 2025 Prospixel Digital. All rights reserved.
          </div>
          <div className="flex gap-2">
            <input 
              placeholder="Subscribe to our newsletter" 
              className="bg-white/5 border border-border text-text px-4 py-2.5 rounded-lg text-sm font-dm-sans w-55 outline-none focus:border-primary/50 transition-colors"
            />
            <button className="btn-primary px-5 py-2.5 rounded-lg text-sm">
              <span>Subscribe</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}