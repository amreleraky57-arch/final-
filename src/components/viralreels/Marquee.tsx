import { useLang } from "@/lib/i18n";

import l1 from "@/assets/logos/marhaba.png";
import l2 from "@/assets/logos/ALADIEN.png";
import l3 from "@/assets/logos/dallah.png";
import l4 from "@/assets/logos/feat2eat.png";
import l5 from "@/assets/logos/mr-koko.png";
import l6 from "@/assets/logos/wild-burger.png";
import l7 from "@/assets/logos/mad-shrimp.png";
import l8 from "@/assets/logos/sokr-w-labn.png";
import l9 from "@/assets/logos/the-burgrest.jpg";
import l10 from "@/assets/logos/taag.png";
import l11 from "@/assets/logos/valancia.png";
import l12 from "@/assets/logos/flat.png";
import l13 from "@/assets/logos/big-belly.png";
import l14 from "@/assets/logos/azooz.png";
import l15 from "@/assets/logos/61.png";
import l16 from "@/assets/logos/wings-and-shrimp.png";
import l17 from "@/assets/logos/power-burger.png";
import l18 from "@/assets/logos/qasr-elmandy.png";
import l19 from "@/assets/logos/crazy-burger.png";
import l20 from "@/assets/logos/ELBOKHARY.png";
import l21 from "@/assets/logos/chickien-wings.png";
import l22 from "@/assets/logos/chickien-fire.png";
import l23 from "@/assets/logos/ASMAK.png";
import l24 from "@/assets/logos/zaytona.png";
import l25 from "@/assets/logos/tataaaaa.png";
import l26 from "@/assets/logos/45395538_2074081079497699_4059974778943963136_n.png";

const LOGOS = [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15, l16, l17, l18, l19, l20, l21, l22, l23, l24, l25, l26];

export function Marquee() {
  const { t } = useLang();
  const row = [...LOGOS, ...LOGOS];
  return (
    <section className="border-y border-white/[0.05] bg-ink-1/40 py-16">
      <div className="mx-auto mb-10 max-w-7xl px-5 lg:px-8 text-center">
        <div className="eyebrow justify-center">{t({ en: "Trusted by ambitious brands", ar: "براندات طموحة تثق بنا" })}</div>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max gap-10 animate-marquee">
          {row.map((logo, i) => (
            <div
              key={i}
              className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:h-36 sm:w-36 lg:h-40 lg:w-40 transition hover:border-white/30 hover:scale-105"
            >
              <img
               src={logo}
                alt="client logo"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
