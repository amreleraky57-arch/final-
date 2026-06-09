import { useLang } from '@/context/LanguageContext'
import { Instagram, Music2 } from 'lucide-react'

const WHATSAPP = 'https://wa.me/201098375423'

export default function Footer() {
  const { t } = useLang()

  const links = [
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.work'), href: '#work' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  return (
    <footer className="bg-brand-darker border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #EC4899, #8B5CF6, #3B82F6)' }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M5 4L14 9L5 14V4Z" fill="white" />
              </svg>
            </div>
            <span className="font-syne font-800 text-white text-lg">
              Viral<span className="text-gradient">Reel</span>
            </span>
          </a>

          {/* Tagline */}
          <p className="font-figtree text-white/30 text-sm hidden md:block">{t('footer.tagline')}</p>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-figtree text-sm text-white/40 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-white/5" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-figtree text-xs text-white/25">{t('footer.copy')}</p>

          <div className="flex items-center gap-5">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="font-figtree text-xs text-white/30 hover:text-white transition-colors"
            >
              WhatsApp: +20 10 98375423
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white transition-colors"
              aria-label="TikTok"
            >
              <Music2 size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
