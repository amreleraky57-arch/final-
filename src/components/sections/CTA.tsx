import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLang } from '@/context/LanguageContext'
import { MessageCircle } from 'lucide-react'

const WHATSAPP = 'https://wa.me/201098375423'

export default function CTA() {
  const { t } = useLang()
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section id="contact" className="py-32 bg-brand-dark relative overflow-hidden" ref={ref}>
      {/* Bold background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 60%)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-brand-gradient-h" />
          <span className="text-xs font-figtree font-500 tracking-[0.25em] text-white/40 uppercase">
            Let's Work Together
          </span>
          <div className="w-8 h-px bg-brand-gradient-h" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-syne text-[clamp(2.5rem,7vw,6rem)] font-800 text-white leading-[0.95] tracking-tight mb-6"
        >
          {t('cta.heading')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-figtree text-white/45 text-xl max-w-xl mx-auto mb-14"
        >
          {t('cta.sub')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-brand-gradient text-white font-figtree font-600 text-base shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/30 hover:-translate-y-1 transition-all duration-300"
          >
            {t('cta.btn1')}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl border border-white/15 text-white/80 font-figtree font-500 text-base hover:border-white/30 hover:text-white hover:-translate-y-1 transition-all duration-300 bg-glass-light"
          >
            <MessageCircle size={18} />
            {t('cta.btn2')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
