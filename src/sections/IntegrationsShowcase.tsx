import { useEffect, useRef, useState } from 'react'
import {
  Shield,
  Search,
  Cloud,
  Globe,
  Server,
  Lock,
  Database,
  Fingerprint,
  Bug,
  BarChart3,
  Cpu,
  CheckCircle2,
} from 'lucide-react'

const integrations = [
  { name: 'CrowdStrike', icon: <Shield className="w-5 h-5" />, category: 'EDR' },
  { name: 'Tenable', icon: <Search className="w-5 h-5" />, category: 'VM' },
  { name: 'Palo Alto', icon: <Cloud className="w-5 h-5" />, category: 'CSPM' },
  { name: 'Zscaler', icon: <Globe className="w-5 h-5" />, category: 'SASE' },
  { name: 'F5', icon: <Server className="w-5 h-5" />, category: 'WAF' },
  { name: 'Forcepoint', icon: <Lock className="w-5 h-5" />, category: 'DLP' },
  { name: 'Imperva', icon: <Database className="w-5 h-5" />, category: 'WAF' },
  { name: 'Symantec', icon: <Fingerprint className="w-5 h-5" />, category: 'EPP' },
  { name: 'Trend Micro', icon: <Bug className="w-5 h-5" />, category: 'XDR' },
  { name: 'BitSight', icon: <BarChart3 className="w-5 h-5" />, category: 'RATINGS' },
  { name: 'HCL BigFix', icon: <Cpu className="w-5 h-5" />, category: 'PATCH' },
  { name: 'Check Point', icon: <CheckCircle2 className="w-5 h-5" />, category: 'FW' },
]

export default function IntegrationsShowcase() {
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
      id="integrations"
      ref={ref}
      className="relative py-24 md:py-32 bg-slate-50"
    >
      {/* Background blobs */}
      <div className="blob w-[600px] h-[600px] bg-blue-900/15 -top-40 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 section-container">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 md:mb-18 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow inline-block mb-5">
            Ecosystem Integration
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight tracking-tight mb-5">
            The tools you trust,
            <span className="gradient-text"> connected.</span>
          </h2>
          <p className="text-lg text-slate-500">
            13+ native integrations. Zero custom engineering required.
          </p>
        </div>

        {/* Integration grid panel */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-8 md:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {integrations.map((integration, i) => (
                <div
                  key={integration.name}
                  className={`flex flex-col items-center gap-3 p-4 md:p-5 rounded-2xl border border-slate-100 hover:border-blue-300 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 cursor-default group ${
                    visible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${300 + i * 60}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-[#0511F2] transition-colors duration-300">
                    {integration.icon}
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                      {integration.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 font-mono">
                      {integration.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom stat */}
            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                <span className="font-bold text-[#0511F2]">13+ integrations</span>{' '}
                with more added every month.{' '}
                <a
                  href="#"
                  className="text-[#0511F2] hover:text-[#4369D9] font-medium underline underline-offset-2"
                >
                  Request a new integration
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
