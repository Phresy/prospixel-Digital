'use client'

import dynamic from 'next/dynamic'

const Hero = dynamic(() => import('@/components/home/Hero'), { ssr: false })
const TrustBar = dynamic(() => import('@/components/home/TrustBar'), { ssr: false })
const ServicesSection = dynamic(() => import('@/components/home/ServicesSection'), { ssr: false })
const RevenueServices = dynamic(() => import('@/components/home/RevenueServices'), { ssr: false })
const WhyUs = dynamic(() => import('@/components/home/WhyUs'), { ssr: false })
const SolutionsSection = dynamic(() => import('@/components/home/SolutionsSection'), { ssr: false })
const SaasProducts = dynamic(() => import('@/components/home/SaasProducts'), { ssr: false })
const Testimonials = dynamic(() => import('@/components/home/Testimonials'), { ssr: false })
const CTABanner = dynamic(() => import('@/components/home/CTABanner'), { ssr: false })

export default function HomePage() {
  return (
    <div className="pt-[70px]">
      <Hero />
      <TrustBar />
      <ServicesSection />
      <RevenueServices />
      <WhyUs />
      <SolutionsSection />
      <SaasProducts />
      <Testimonials />
      <CTABanner />
    </div>
  )
}