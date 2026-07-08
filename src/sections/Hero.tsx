import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import GlobeNetwork from '@/components/GlobeNetwork'

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-slate-50"
    >
      {/* Background blobs */}
      <div className="blob w-[500px] h-[500px] bg-blue-900/25 -top-32 -right-32 animate-pulse-slow" />
      <div className="blob w-[400px] h-[400px] bg-blue-700/20 bottom-0 -left-20 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="blob w-[300px] h-[300px] bg-blue-500/15 top-1/2 left-1/3 animate-pulse-slow" style={{ animationDelay: '1s' }} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#0511F2 1px, transparent 1px), linear-gradient(90deg, #0511F2 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container pt-32 md:pt-40 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
          {/* Left: Text */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="eyebrow inline-block mb-6">
              Real-Time Posture Intelligence
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] leading-[1.05] tracking-tight text-slate-900 mb-6">
              Map your{' '}
              <span className="gradient-text">risk.</span>
              <br />
              Secure your{' '}
              <span className="gradient-text">surface.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 max-w-xl leading-relaxed mb-10">
              Unify data from 13+ security tools into a single correlated view
              of your external and internal threat landscape.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold btn-gradient shadow-button group"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Right: 3D Globe */}
          <div
            className={`relative h-[400px] sm:h-[500px] lg:h-[600px] transition-all duration-1000 delay-300 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="absolute inset-0">
              <GlobeNetwork />
            </div>

            {/* Floating stat cards */}
            <div className="absolute top-8 right-4 md:right-8 glass-card px-4 py-3 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Active Tools</p>
                  <p className="text-sm font-bold text-slate-900">13 Connected</p>
                </div>
              </div>
            </div>

            <div
              className="absolute bottom-12 left-4 md:left-0 glass-card px-4 py-3 animate-float"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Critical Risk</p>
                  <p className="text-sm font-bold text-slate-900">16 Findings</p>
                </div>
              </div>
            </div>

            <div
              className="absolute top-1/2 -right-2 md:right-2 glass-card px-4 py-3 animate-float"
              style={{ animationDelay: '0.75s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0511F2]" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Total Findings</p>
                  <p className="text-sm font-bold text-slate-900">27 Detected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

