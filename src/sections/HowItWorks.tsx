import { useEffect, useRef, useState } from 'react'
import { Link2, Brain, Zap } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Connect',
    description:
      'Link your existing security tools in minutes. SecVisor supports 13+ native integrations with zero custom engineering.',
    icon: <Link2 className="w-6 h-6" />,
    color: 'from-[#0511F2] to-[#4369D9]',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-700',
  },
  {
    number: '02',
    title: 'Correlate',
    description:
      'SecVisor normalizes and enriches findings across every source, creating a unified view of your security posture.',
    icon: <Brain className="w-6 h-6" />,
    color: 'from-[#4369D9] to-[#0511F2]',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-700',
  },
  {
    number: '03',
    title: 'Act',
    description:
      'Prioritize with AI recommendations and track remediation to resolution. Prove security value to the board.',
    icon: <Zap className="w-6 h-6" />,
    color: 'from-[#F2913D] to-[#F2E205]',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-700',
  },
]

export default function HowItWorks() {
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
      id="how-it-works"
      ref={ref}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Background blobs */}
      <div className="blob w-[500px] h-[500px] bg-blue-900/15 top-0 right-0" />
      <div className="blob w-[400px] h-[400px] bg-blue-700/15 bottom-0 left-0" />

      <div className="relative z-10 section-container">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow inline-block mb-5">How It Works</span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight tracking-tight">
            Three steps to
            <span className="gradient-text"> unified security.</span>
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative transition-all duration-700 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <div className="shadow-card p-8 lg:p-10 h-full group hover:-translate-y-2">
                {/* Number badge */}
                <div className="flex items-center justify-between mb-8">
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.bgColor} flex items-center justify-center ${step.textColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    {step.icon}
                  </div>
                  <span className="font-mono text-4xl font-bold text-slate-100 select-none">
                    {step.number}
                  </span>
                </div>

                {/* Connector line (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 -right-5 w-10 h-[2px] bg-gradient-to-r from-slate-200 to-transparent z-10" />
                )}

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
