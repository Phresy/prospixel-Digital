'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Icon } from './Icons'
import { NAV_ITEMS } from '../../lib/constants'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    // Prevent body scroll when menu closes
    document.body.style.overflow = ''
  }

  const openMenu = () => {
    setMenuOpen(true)
    // Prevent body scroll when menu is open
    document.body.style.overflow = 'hidden'
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Function to get contact URL with parameters
  const getContactUrl = (inquiry: string) => {
    return `/contact?source=navbar&inquiry=${inquiry}`
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm' 
          : 'bg-white/80 backdrop-blur-sm border-b border-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-16 md:h-17.5 gap-6">
          {/* Logo with Image */}
          <Link href="/" className="cursor-pointer flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-xl overflow-hidden shadow-md transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Prospixel Digital Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-syne font-extrabold text-[13px] md:text-[15px] text-gray-900 leading-tight">Prospixel</div>
              <div className="text-[8px] md:text-[9.5px] text-gray-500 tracking-widest font-medium">DIGITAL</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-1 flex-1 justify-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  pathname === item.href 
                    ? 'text-primary bg-primary/10' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex gap-3 shrink-0">
            <Link 
              href={getContactUrl('consultation')} 
              className="px-4 py-2 rounded-lg text-[13px] font-medium text-primary border border-primary/30 hover:bg-primary/5 hover:border-primary/50 transition-all"
            >
              Book Consultation
            </Link>
            <Link 
              href={getContactUrl('quote')} 
              className="btn-primary px-4 py-2 rounded-lg text-[13px] shadow-sm"
            >
              <span>Get Quote</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={openMenu} 
            className="lg:hidden text-gray-700 ml-auto hover:text-primary transition-colors p-2"
            aria-label="Open menu"
          >
            
            <Icon name="menu" size={24} />
            
          </button>
          
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeMenu}
          />
          
          {/* Menu Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl animate-slide-in-right">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-lg overflow-hidden">
                  <Image
                    src="/logo.png"
                    alt="Prospixel Digital Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-syne font-extrabold text-sm text-gray-900">Prospixel</div>
                  <div className="text-[8px] text-gray-500 tracking-widest font-medium">DIGITAL</div>
                </div>
              </Link>
              <button 
                onClick={closeMenu} 
                className="text-gray-400 hover:text-gray-600 transition-colors p-2"
                aria-label="Close menu"
              >
                <Icon name="x" size={22} />
              </button>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 overflow-y-auto py-6 px-6">
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      pathname === item.href 
                        ? 'text-primary bg-primary/10' 
                        : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                    {pathname === item.href && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer with CTA Buttons */}
            <div className="p-6 border-t border-gray-100 space-y-3">
              <Link
                href={getContactUrl('consultation')}
                onClick={closeMenu}
                className="flex items-center justify-center w-full px-6 py-3 rounded-xl text-sm font-medium text-primary border border-primary/30 hover:bg-primary/5 transition-all"
              >
                Book Consultation
              </Link>
              <Link
                href={getContactUrl('quote')}
                onClick={closeMenu}
                className="flex items-center justify-center w-full px-6 py-3 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all shadow-sm"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Add animation keyframes to your globals.css */}
      <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </>
  )
}