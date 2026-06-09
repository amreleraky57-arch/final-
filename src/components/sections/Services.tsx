import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLang } from '@/context/LanguageContext'
import { Film, Users, TrendingUp, Lightbulb } from 'lucide-react'

const services = [
  { icon: Film, num: '01' },
  { icon: Users, num: '02' },
  { icon: TrendingUp, num: '03' },
  { icon: Lightbulb, num: '04' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Services() {
  const { t } = useLang()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const items = [
    { ...services[0], title: t('services.s1.title'), desc: t('services.s1.desc') },
    { ...services[1], title: t('services.s2.title'), desc: t('services.s2.desc') },
    { ...services[2], title: t('services.s3.title'), desc: t('services.s3.desc') },
    { ...services[3], title: t('services.s4.title'), desc: t('services.s4.desc') },
  ]

  return (
    <section id="services" className="section-pad bg-brand-dark relative overflow-hidden">
      {/* Subtle background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] opacity-30"
        style={{ background: 'linear-gradient(90deg, transparent, #8B5CF6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-brand-gradient-h" />
            <span className="text-xs font-figtree font-500 tracking-[0.25em] text-white/40 uppercase">
              {t('services.label')}
            </span>
          </div>
          <h2 className="font-syne text-[clamp(2.5rem,5vw,4.5rem)] font-800 text-white leading-tight max-w-3xl">
            {t('services.heading')}
          </h2>
          <p className="font-figtree text-white/40 mt-4 text-lg max-w-xl">
            {t('services.sub')}
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="group relative rounded-2xl p-8 bg-glass-light border border-white/5 hover:border-white/10 transition-all duration-500 cursor-default overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at 30% 50%, rgba(139,92,246,0.06) 0%, transparent 70%)' }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-purple-500/30 transition-colors duration-300">
                      <Icon size={22} className="text-white/60 group-hover:text-purple-400 transition-colors duration-300" />
                    </div>
                    <span className="font-syne text-5xl font-800 text-white/5 group-hover:text-white/8 transition-colors leading-none">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="font-syne text-2xl font-700 text-white mb-4 group-hover:text-gradient transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="font-figtree text-white/45 leading-relaxed text-[0.95rem]">
                    {item.desc}
                  </p>

                  {/* Bottom gradient line */}
                  <div className="mt-8 w-0 group-hover:w-full h-px transition-all duration-500 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #EC4899, #8B5CF6)' }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
