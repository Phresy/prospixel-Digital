'use client'

import { ReactNode } from 'react'
import { Navbar } from '../ui/Navbar'
import { Footer } from '../ui/Footer'

export default function ClientWrapper({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  )
}