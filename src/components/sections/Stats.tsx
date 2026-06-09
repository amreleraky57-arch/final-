import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLang } from '@/context/LanguageContext'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const startedRef = useRef(false)
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (inView && !startedRef.current) {
      startedRef.current = true
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0
      const timer = setInterval(() => {
        current = Math.min(current + increment, target)
        setCount(Math.floor(current))
        if (current >= target) clearInterval(timer)
      }, duration / steps)
    }
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  const { t } = useLang()

  const stats = [
    { value: 6, suffix: 'M+', label: t('stats.views'), desc: 'Across all platforms' },
    { value: 50, suffix: '+', label: t('stats.brands'), desc: 'Across industries' },
    { value: 75, suffix: '%', label: t('stats.retention'), desc: 'Long-term partnerships' },
  ]

  return (
    <section className="py-28 bg-brand-dark relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(236,72,153,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative group rounded-2xl p-10 bg-glass-light border border-white/5 hover:border-white/10 transition-all duration-500 text-center overflow-hidden"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
              />

              <div className="relative z-10">
                <div className="font-syne text-[4rem] font-800 leading-none mb-3 text-gradient">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-syne text-xl font-700 text-white mb-2">{stat.label}</div>
                <div className="font-figtree text-sm text-white/35">{stat.desc}</div>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #8B5CF6, transparent)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
