import { useEffect, useRef, useState } from 'react'

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionTop = rect.top
      const sectionHeight = rect.height

      // Calculate progress: 0 when section enters, 1 when fully scrolled through
      const rawProgress = (windowHeight - sectionTop) / (windowHeight + sectionHeight)
      const clamped = Math.max(0, Math.min(1, rawProgress))
      setProgress(clamped)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const words = ['Your', 'security', 'data', 'lives', 'in', 'silos.', 'Your', 'risks', "don't."]

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-44 bg-slate-50 overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="blob w-[600px] h-[600px] bg-blue-900/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 section-container">
        <div className="max-w-5xl mx-auto text-center">
          {/* Word-by-word reveal */}
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight">
            {words.map((word, i) => {
              const wordStart = i / words.length
              const wordEnd = (i + 1) / words.length
              const wordProgress = Math.max(
                0,
                Math.min(1, (progress - wordStart) / (wordEnd - wordStart))
              )
              const isHighlighted = word === 'silos.' || word === "don't."

              return (
                <span
                  key={i}
                  className="inline-block mr-[0.3em] transition-all duration-300"
                  style={{
                    opacity: wordProgress > 0.3 ? 1 : 0.15,
                    transform: `translateY(${wordProgress > 0.3 ? 0 : 12}px)`,
                    color:
                      isHighlighted && wordProgress > 0.5
                        ? '#2d2d2d'
                        : wordProgress > 0.5
                        ? '#0f172a'
                        : '#94a3b8',
                  }}
                >
                  {word}
                </span>
              )
            })}
          </h2>

          {/* Body text fades in after words */}
          <p
            className="mt-10 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed transition-all duration-700"
            style={{
              opacity: progress > 0.7 ? 1 : 0,
              transform: `translateY(${progress > 0.7 ? 0 : 20}px)`,
            }}
          >
            Modern SOCs run a dozen tools — EDR, CSPM, vulnerability management,
            DLP, WAF, and more. Each generates alerts in its own language. The
            result: alert fatigue, missed connections, and slower response times.
            SecVisor breaks down those silos so your team can focus on what
            actually matters.
          </p>
        </div>
      </div>
    </section>
  )
}
