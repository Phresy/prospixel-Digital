'use client'

import Link from 'next/link'
import { Icon } from '../ui/Icons'
import { Button } from '../ui/Button'

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Blobs */}
      <div className="absolute top-[15%] left-[5%] w-125 h-125 bg-[radial-gradient(circle,rgba(37,99,235,0.15)_0%,transparent_70%)] rounded-full animate-blob" />
      <div className="absolute bottom-[10%] right-[5%] w-100 h-100 bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_70%)] rounded-full animate-blob" style={{ animationDelay: '2s' }} />

      {/* Floating cards */}
      {[
        { icon: "shield", label: "Cybersecurity", top: "20%", right: "8%", delay: "0s" },
        { icon: "cloud", label: "Cloud Solutions", top: "55%", right: "4%", delay: "1s" },
        { icon: "cpu", label: "AI Powered", top: "70%", left: "4%", delay: "0.5s" },
      ].map((card, i) => (
        <div key={i} className="glass animate-float absolute hidden lg:flex items-center gap-3 p-3.5 rounded-xl max-w-45" 
             style={{ top: card.top, left: card.left, right: card.right, animationDelay: card.delay }}>
          <div className="w-9 h-9 rounded-lg bg-linear-to-br from-primary to-accent flex items-center justify-center shrink-0">
            <Icon name={card.icon} size={16} color="white" />
          </div>
          <div>
            <div className="text-xs font-semibold text-text">{card.label}</div>
            <div className="text-[10px] text-text-muted">Enterprise Grade</div>
          </div>
        </div>
      ))}

      <div className="max-w-7xl mx-auto px-6 py-32 md:py-40 relative z-10">
       
        <h1 className="text-5xl md:text-6xl lg:text-7xl max-w-4xl mb-6 leading-[1.05]">
          Transform Your Business{" "}
          <span className="gradient-text">Through Technology</span>
        </h1>

        <p className="text-base md:text-lg text-text-muted max-w-2xl mb-10 leading-relaxed">
          Prospixel Digital helps businesses scale through software engineering, cloud solutions, network infrastructure, AI automation, cybersecurity, and managed IT services.
        </p>

        <div className="flex gap-3.5 flex-wrap">
          <Button href="/contact" variant="primary" className="px-8 py-3.5 rounded-xl text-sm">
            Get Started <Icon name="arrow" size={16} color="white" className="inline-block ml-2" />
          </Button>
          <Button href="/contact" variant="outline" className="px-8 py-3.5 rounded-xl text-sm">
            Schedule Consultation
          </Button>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-14 flex gap-2.5 flex-wrap">
          {["Software Development", "Mobile Development", "IT Consulting", "Cloud Solutions", "Networking", "Digital Marketing", "AI Solutions", "Data Analytics"].map(tech => (
            <span key={tech} className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs text-text-muted font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}