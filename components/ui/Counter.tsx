'use client'

import { useState, useEffect, useRef } from 'react'

interface CounterProps {
  end: number
  suffix?: string
  duration?: number
}

export function Counter({ end, suffix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const step = end / (duration / 16)
          const timer = setInterval(() => {
            start = Math.min(start + step, end)
            setCount(Math.floor(start))
            if (start >= end) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}