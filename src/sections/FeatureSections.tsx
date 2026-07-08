import { useEffect, useRef, useState } from 'react'
import { ArrowRight, LayoutDashboard, Search, Sparkles, Plug, FileText } from 'lucide-react'

interface Feature {
  id: string
  eyebrow: string
  title: string
  description: string
  cta: string
  image: string
  icon: React.ReactNode
  reverse?: boolean
}

const features: Feature[] = [
  {
    id: 'dashboard',
    eyebrow: 'Unified Security Dashboard',
    title: 'See everything in one place.',
    description:
      'Track total findings, critical risk, active tools, and resolved issues. View severity distribution, findings by source, integration health, and recent findings — all from a single pane of glass.',
    cta: 'See the dashboard',
    image: '/landing-assets/dashboard.png',
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    id: 'findings',
    eyebrow: 'Findings with Context',
    title: 'Every alert, fully explained.',
    description:
      'Filter and search across all sources by severity, tool, status, or asset. Drill into any finding for a complete breakdown: description, affected asset, CVSS score, category, remediation guidance, and references.',
    cta: 'Explore findings',
    image: '/landing-assets/findings.png',
    icon: <Search className="w-5 h-5" />,
    reverse: true,
  },
  {
    id: 'recommendations',
    eyebrow: 'Smart Recommendations',
    title: 'Let AI prioritize your next move.',
    description:
      'SecVisor groups findings into risk categories like Vulnerability Management, Malware & Active Compromise, and Data Loss Prevention — then recommends concrete mitigation actions ranked by impact.',
    cta: 'View recommendations',
    image: '/landing-assets/recommendations.png',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: 'integrations',
    eyebrow: 'Integrations That Just Work',
    title: 'Connect the tools you already trust.',
    description:
      'Integrate with 13+ leading security platforms in minutes. Manage sync status, schedule refreshes, and toggle sources — no custom engineering required.',
    cta: 'See integrations',
    image: '/landing-assets/integrations.png',
    icon: <Plug className="w-5 h-5" />,
    reverse: true,
  },
  {
    id: 'reports',
    eyebrow: 'Reports for the Board',
    title: 'Prove security value in minutes.',
    description:
      'Generate clean, executive-ready security reports with one click. Export in HTML and share consistent updates with leadership, auditors, and customers.',
    cta: 'View reports',
    image: '/landing-assets/reports.png',
    icon: <FileText className="w-5 h-5" />,
  },
]

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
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

  const textContent = (
    <div
      className={`flex flex-col justify-center transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-[#0511F2]">
          {feature.icon}
        </div>
        <span className="eyebrow text-[#0511F2]">{feature.eyebrow}</span>
      </div>

      <h3 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-5">
        {feature.title}
      </h3>

      <p className="text-base md:text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
        {feature.description}
      </p>

      <a
        href="#"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0511F2] hover:text-[#4369D9] transition-colors group w-fit"
      >
        {feature.cta}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  )

  const imageContent = (
    <div
      className={`relative transition-all duration-700 delay-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{
        perspective: '2000px',
      }}
    >
      <div
        className="relative rounded-2xl overflow-hidden shadow-soft border border-slate-100 bg-white transition-transform duration-500 hover:shadow-soft-hover group"
        style={{
          transform: feature.reverse
            ? 'rotateY(-4deg) rotateX(2deg)'
            : 'rotateY(4deg) rotateX(2deg)',
        }}
      >
        {/* Screenshot */}
        <img
          src={feature.image}
          alt={feature.eyebrow}
          className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
          loading="lazy"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0511F2]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Decorative colored shadow behind */}
      <div
        className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#0511F2]/10 to-[#4369D9]/10 -z-10 blur-xl"
        aria-hidden="true"
      />
    </div>
  )

  return (
    <div
      ref={ref}
      id={feature.id}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        index !== features.length - 1 ? 'mb-28 md:mb-36' : ''
      }`}
    >
      {feature.reverse ? (
        <>
          {imageContent}
          {textContent}
        </>
      ) : (
        <>
          {textContent}
          {imageContent}
        </>
      )}
    </div>
  )
}

export default function FeatureSections() {
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (headerRef.current) observer.observe(headerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="relative py-24 md:py-32 bg-slate-50">
      {/* Background blobs */}
      <div className="blob w-[500px] h-[500px] bg-blue-900/20 -top-40 -left-40" />
      <div className="blob w-[400px] h-[400px] bg-blue-700/20 bottom-20 -right-32" />

      <div className="relative z-10 section-container">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-20 md:mb-28 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow inline-block mb-5">Platform Intelligence</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight tracking-tight mb-6">
            Stop switching tabs.
            <br />
            <span className="gradient-text">Start seeing clearly.</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Correlate findings from EDR, CSPM, vulnerability scanners, DLP, WAF,
            and more — then act on AI-prioritized recommendations.
          </p>
        </div>

        {/* Feature cards */}
        {features.map((feature, i) => (
          <FeatureCard key={feature.id} feature={feature} index={i} />
        ))}
      </div>
    </section>
  )
}

