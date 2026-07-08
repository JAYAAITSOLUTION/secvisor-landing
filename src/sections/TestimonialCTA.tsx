import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Quote } from 'lucide-react'

export default function TestimonialCTA() {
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
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="cta"
      ref={ref}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Background blobs */}
      <div className="blob w-[600px] h-[600px] bg-blue-900/20 top-0 right-0" />
      <div className="blob w-[500px] h-[500px] bg-blue-700/15 bottom-0 left-0" />

      <div className="relative z-10 section-container">
        {/* Testimonial */}
        <div
          className={`max-w-4xl mx-auto text-center mb-24 md:mb-32 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-100 text-[#0511F2] mb-8">
            <Quote className="w-5 h-5" />
          </div>

          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-slate-800 leading-snug tracking-tight mb-8">
            "SecVisor cut our mean-time-to-triage in half. Instead of logging
            into five consoles, our analysts have one view and a prioritized list
            of what to fix first."
          </blockquote>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0511F2] to-[#4369D9] flex items-center justify-center text-white text-sm font-bold">
              C
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900">CISO</p>
              <p className="text-sm text-slate-500">Mid-size fintech</p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div
          className={`relative max-w-4xl mx-auto transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0511F2] via-[#0511F2] to-[#4369D9] px-8 py-16 md:px-16 md:py-20 text-center">
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Decorative orbs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-1000/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-slate-1000/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight tracking-tight mb-5">
                Stop switching tabs.
                <br />
                Start seeing clearly.
              </h2>

              <p className="text-blue-200 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Join security teams using SecVisor to unify their stack and
                accelerate response.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold bg-white text-slate-900 hover:bg-blue-50 transition-all duration-200 shadow-lg group"
                >
                  Request a Demo
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold border border-blue-300/50 text-white hover:bg-blue-800/50 transition-all duration-200"
                >
                  Talk to Sales
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

