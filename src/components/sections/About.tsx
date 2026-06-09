import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLang } from '@/context/LanguageContext'

export default function About() {
  const { t } = useLang()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="section-pad bg-brand-darker relative overflow-hidden">
      {/* Top border line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #3B82F6, transparent)' }}
      />

      {/* Background accent */}
      <div
        className="absolute -right-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-20 items-center">
          {/* Left: headings */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-10"
            >
              <div className="w-8 h-px bg-brand-gradient-h" />
              <span className="text-xs font-figtree font-500 tracking-[0.25em] text-white/40 uppercase">
                {t('about.label')}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-syne text-[clamp(1.2rem,2.5vw,1.8rem)] font-600 text-white/40 uppercase tracking-wider mb-4"
            >
              {t('about.heading1')}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="font-syne text-[clamp(2rem,4.5vw,4rem)] font-800 text-white leading-[1.05] mb-2">
                {t('about.heading2')}
              </h2>
              <h2 className="font-syne text-[clamp(2rem,4.5vw,4rem)] font-800 text-gradient leading-[1.05]">
                {t('about.heading3')}
              </h2>
            </motion.div>
          </div>

          {/* Right: body text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <p className="font-syne text-[clamp(1.5rem,2.5vw,2rem)] font-700 text-white leading-tight">
              {t('about.p1')}
            </p>

            <p className="font-figtree text-white/55 text-lg leading-relaxed">
              {t('about.p2')}
            </p>

            <p className="font-figtree text-white/55 text-lg leading-relaxed">
              {t('about.p3')}
            </p>

            {/* Decorative line */}
            <div className="flex items-center gap-4 mt-6">
              <div className="h-16 w-px" style={{ background: 'linear-gradient(to bottom, #EC4899, #8B5CF6)' }} />
              <p className="font-figtree text-white/30 text-sm italic max-w-xs">
                Great content starts long before the camera starts recording.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
