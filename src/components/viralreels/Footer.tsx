import { SOCIALS } from "./SocialStrip";
import { useLang } from "@/lib/i18n";
import { ViralReelsLogo } from "./Logo";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-white/[0.06] bg-ink-1/40 py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <ViralReelsLogo size={48} />
          <p className="mt-5 max-w-sm text-sm text-slate-soft/65">
            {t({
              en: "Premium viral content studio. UGC, reels, and AI-powered content systems for the creator-economy era.",
              ar: "ستوديو محتوى فيروسي بريميوم. صنّاع محتوى، ريلز، وأنظمة AI لعصر اقتصاد المحتوى.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:scale-110 hover:border-white/30 hover:bg-white/10">
                <s.Icon size={18} />
              </a>
            ))}
            <a href="https://wa.me/201107195045" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full text-white shadow-[0_8px_24px_-8px_rgba(37,211,102,0.7)] transition hover:scale-110" style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" }}>
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.2 4.9 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-slate-soft/50">{t({ en: "Studio", ar: "الستوديو" })}</div>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { en: "Services", ar: "الخدمات", href: "#services" },
              { en: "Portfolio", ar: "الأعمال", href: "#portfolio" },
              { en: "UGC", ar: "صناع المحتوى", href: "#ugc" },
              { en: "About", ar: "من نحن", href: "#about" },
            ].map((l) => (
              <li key={l.href}><a href={l.href} className="text-slate-soft/75 hover:text-white">{t(l)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-soft/50">{t({ en: "Legal", ar: "قانوني" })}</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="text-slate-soft/75 hover:text-white">{t({ en: "Privacy", ar: "الخصوصية" })}</a></li>
            <li><a href="#" className="text-slate-soft/75 hover:text-white">{t({ en: "Terms", ar: "الشروط" })}</a></li>
            <li><a href="mailto:hello@viralreels.studio" className="text-slate-soft/75 hover:text-white">hello@viralreels.studio</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/5 px-5 pt-6 text-xs text-slate-soft/50 lg:px-8">
        <div>© {new Date().getFullYear()} ViralReels Studio. {t({ en: "All rights reserved.", ar: "جميع الحقوق محفوظة." })}</div>
        <div>{t({ en: "Crafted for the creator economy.", ar: "صُمم لاقتصاد صنّاع المحتوى." })}</div>
      </div>
    </footer>
  );
}
