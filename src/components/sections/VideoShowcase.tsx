import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLang } from '@/context/LanguageContext'

interface ReelCardProps {
  src: string
  index: number
}

function ReelCard({ src, index }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleMouseEnter = () => {
    videoRef.current?.play()
  }
  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden aspect-[9/16] bg-brand-card border border-white/5 hover:border-white/15 transition-all duration-500 cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
        style={{ boxShadow: 'inset 0 0 40px rgba(139,92,246,0.15)' }}
      />

      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        poster=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-20" />

      {/* Play indicator */}
      <div className="absolute inset-0 flex items-center justify-center z-30 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 3L13 8L4 13V3Z" fill="white" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

interface ShowcaseSectionProps {
  title: string
  desc: string
  videos: string[]
  index: number
}

function ShowcaseSection({ title, desc, videos, index }: ShowcaseSectionProps) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 py-24 border-t border-white/5" ref={ref}>
      {/* Sticky left column */}
      <div className="lg:sticky lg:top-32 h-fit">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.05 }}
        >
          <span className="font-syne text-[clamp(2.5rem,5vw,5rem)] font-800 text-white/5 leading-none block mb-6">
            0{index + 1}
          </span>
          <h3 className="font-syne text-[clamp(1.8rem,3vw,3rem)] font-800 text-white leading-tight mb-4">
            {title}
          </h3>
          <p className="font-figtree text-white/40 text-base leading-relaxed max-w-xs">
            {desc}
          </p>
          <div className="mt-6 w-12 h-1 rounded-full"
            style={{ background: 'linear-gradient(90deg, #EC4899, #8B5CF6)' }}
          />
        </motion.div>
      </div>

      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((src, i) => (
          <ReelCard key={i} src={src} index={i} />
        ))}
      </div>
    </div>
  )
}

export default function VideoShowcase() {
  const { t } = useLang()

  const sections = [
    {
      title: t('work.storytelling'),
      desc: t('work.storytelling.desc'),
      videos: [
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      ],
    },
    {
      title: t('work.skits'),
      desc: t('work.skits.desc'),
      videos: [
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      ],
    },
    {
      title: t('work.voxpop'),
      desc: t('work.voxpop.desc'),
      videos: [
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
      ],
    },
  ]

  return (
    <section id="work" className="section-pad bg-brand-darker relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #EC4899, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-brand-gradient-h" />
            <span className="text-xs font-figtree font-500 tracking-[0.25em] text-white/40 uppercase">
              {t('work.label')}
            </span>
          </div>
          <h2 className="font-syne text-[clamp(2.5rem,5vw,4.5rem)] font-800 text-white leading-tight">
            {t('work.heading')}
          </h2>
          <p className="font-figtree text-white/40 mt-4 text-lg max-w-xl">
            {t('work.sub')}
          </p>
        </motion.div>

        {sections.map((section, i) => (
          <ShowcaseSection
            key={i}
            title={section.title}
            desc={section.desc}
            videos={section.videos}
            index={i}
          />
        ))}
      </div>
    </section>
  )
}
