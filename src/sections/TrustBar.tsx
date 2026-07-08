import { useEffect, useRef, useState } from 'react'

const partners = [
  'CrowdStrike',
  'Tenable',
  'Palo Alto',
  'Zscaler',
  'F5',
  'Forcepoint',
  'Imperva',
  'Symantec',
  'Trend Micro',
  'BitSight',
  'HCL BigFix',
]

const stats = [
  { value: '13+', label: 'Integrations' },
  { value: 'Unified', label: 'Findings View' },
  { value: 'AI-Powered', label: 'Recommendations' },
]

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-16 md:py-20 bg-white border-y border-slate-100">
      <div className="section-container">
        {/* Label */}
        <p
          className={`text-center text-sm font-medium text-slate-400 mb-10 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Trusted architecture for the tools you already use
        </p>

        {/* Partner names */}
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-12 mb-14">
          {partners.map((name, i) => (
            <span
              key={name}
              className={`text-sm md:text-base font-semibold text-slate-400 hover:text-slate-600 transition-all duration-500 cursor-default ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {name}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${400 + i * 100}ms` }}
            >
              <p className="text-2xl md:text-3xl font-extrabold gradient-text mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
