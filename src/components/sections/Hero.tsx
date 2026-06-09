import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { MessageCircle } from 'lucide-react'

const WHATSAPP = 'https://wa.me/201098375423'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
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
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const { t, isAr } = useLang()

  const stats = [
    { value: 6, suffix: 'M+', label: t('stats.views') },
    { value: 50, suffix: '+', label: t('stats.brands') },
    { value: 75, suffix: '%', label: t('stats.retention') },
  ]

  const lines = [
    t('hero.line1'),
    t('hero.line2'),
    t('hero.line3'),
    t('hero.line4'),
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-darker"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }}
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-30"
            style={{
              left: `${(i * 5.1 + 3) % 100}%`,
              top: `${(i * 7.3 + 10) % 100}%`,
              background: i % 3 === 0 ? '#EC4899' : i % 3 === 1 ? '#8B5CF6' : '#3B82F6',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl">
          {/* Label */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex items-center gap-3 mb-10"
          >
            <div className="w-8 h-px bg-brand-gradient-h" />
            <span className="text-xs font-figtree font-500 tracking-[0.25em] text-white/40 uppercase">
              Content Creation Agency
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden mb-10" dir={isAr ? 'rtl' : 'ltr'}>
            {lines.map((line, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={i + 1}
                className="overflow-hidden"
              >
                <h1
                  className={`font-syne leading-[0.9] tracking-tight ${
                    i === 1
                      ? 'text-gradient text-[clamp(4rem,11vw,10rem)]'
                      : 'text-white text-[clamp(3.5rem,10vw,9rem)]'
                  }`}
                >
                  {line}
                </h1>
              </motion.div>
            ))}
          </div>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="font-figtree text-white/55 text-lg leading-relaxed max-w-2xl mb-12"
          >
            {t('hero.sub')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className="flex flex-wrap gap-4 mb-24"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-gradient text-white font-figtree font-600 text-sm shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              {t('hero.cta1')}
              <span className="text-white/70 group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/15 text-white/80 font-figtree font-500 text-sm hover:border-white/30 hover:text-white transition-all duration-300 hover:-translate-y-0.5 bg-glass-light"
            >
              <MessageCircle size={16} />
              {t('hero.cta2')}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={7}
            className="flex flex-wrap gap-12"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="font-syne text-[2.5rem] font-800 text-gradient leading-none">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-figtree text-sm text-white/40 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #090B14)' }}
      />
    </section>
  )
}
