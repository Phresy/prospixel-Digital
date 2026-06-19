'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

const extensions = [
  { ext: ".com", price: "GH₵ 120/yr", popular: true },
  { ext: ".net", price: "GH₵ 95/yr", popular: false },
  { ext: ".org", price: "GH₵ 90/yr", popular: false },
  { ext: ".io", price: "GH₵ 350/yr", popular: true },
  { ext: ".gh", price: "GH₵ 200/yr", popular: true },
  { ext: ".tech", price: "GH₵ 280/yr", popular: false },
  { ext: ".app", price: "GH₵ 220/yr", popular: false },
  { ext: ".co", price: "GH₵ 180/yr", popular: false },
]

export default function DomainsPage() {
  const [query, setQuery] = useState("")

  return (
    <div className="pt-17.5">
      <div className="bg-linear-to-br from-bg via-surface to-[#ececed] px-6 py-20 md:py-24 text-center grid-bg">
        <div className="section-label inline-flex mx-auto">Domain Registration</div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto mb-4">
          Find Your Perfect <span className="gradient-text">Domain Name</span>
        </h1>
        <p className="text-text-muted max-w-md mx-auto text-sm md:text-base mb-10">Register, transfer, and manage your domains with ease.</p>
        
        <div className="max-w-2xl mx-auto flex gap-2.5">
          <div className="flex-1 relative">
            <Icon name="search" size={18} color="#8899BB" className="absolute left-4 top-1/2 -translate-y-1/2" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for your domain name..."
              className="w-full py-4 pl-11 pr-4 bg-white/5 border border-border rounded-xl text-text text-sm font-dm-sans outline-none focus:border-primary/50 transition-colors" />
          </div>
          <Button variant="primary" className="px-7 py-4 rounded-xl text-sm">Search</Button>
        </div>
      </div>

      <Section>
        <h2 className="text-3xl md:text-4xl text-center mb-10">Popular <span className="gradient-text">Extensions</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {extensions.map((e, i) => (
            <div key={i} className="glass glass-hover p-6 rounded-xl text-center relative">
              {e.popular && <span className="tag absolute top-3 right-3 bg-primary/15 border border-primary/30 text-accent text-[10px]">Popular</span>}
              <div className="text-3xl font-syne font-extrabold text-text mb-2">{e.ext}</div>
              <div className="text-sm font-semibold text-accent mb-3.5">{e.price}</div>
              <Button href="/contact" variant="primary" className="px-5 py-2 rounded-lg text-xs">Register</Button>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}