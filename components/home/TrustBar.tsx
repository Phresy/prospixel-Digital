'use client'

import { Counter } from '../ui/Counter'

export default function TrustBar() {
  const stats = [
    { icon: "clock", value: 5, suffix: "+", label: "Years Experience" },
    { icon: "check", value: 200, suffix: "+", label: "Projects Delivered" },
    { icon: "users", value: 80, suffix: "+", label: "Clients Served" },
    { icon: "headphones", value: 24, suffix: "/7", label: "Support Available" },
  ]

  return (
    <div className="bg-surface-high">
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-syne font-extrabold text-text leading-tight">
                <Counter end={s.value} suffix={s.suffix} />
              </div>
              <div className="text-text-muted text-sm mt-2 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}