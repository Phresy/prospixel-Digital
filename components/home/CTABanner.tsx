'use client'

import Link from 'next/link'
import { Button } from '../ui/Button'

export default function CTABanner() {
  return (
    <div className="px-6 mb-0">
      <div className="max-w-7xl mx-auto">
        <div className="bg-linear-to-br from-primary/15 to-accent/10 border border-primary/25 rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
              Ready to <span className="gradient-text">Scale Your Business?</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base max-w-md mx-auto mb-9">
              Partner with Prospixel Digital and leverage enterprise technology to accelerate your growth trajectory.
            </p>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <Button href="/contact?source=cta&inquiry=quote" variant="primary" className="px-8 py-3.5 rounded-xl text-sm">
                Request Quote
              </Button>
              <Button href="/contact?source=cta&inquiry=consultation" variant="outline" className="px-8 py-3.5 rounded-xl text-sm">
                Talk To An Expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}