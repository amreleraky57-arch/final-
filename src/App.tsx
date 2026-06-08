import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/viralreels/Navbar";
import { Hero } from "@/components/viralreels/Hero";
import { Marquee } from "@/components/viralreels/Marquee";
import { Services } from "@/components/viralreels/Services";
import { Portfolio } from "@/components/viralreels/Portfolio";
import { CinematicReels } from "@/components/viralreels/CinematicReels";
import { UGC } from "@/components/viralreels/UGC";
import { Stats } from "@/components/viralreels/Stats";
import { About } from "@/components/viralreels/About";
import { Testimonials } from "@/components/viralreels/Testimonials";
import { FAQ } from "@/components/viralreels/FAQ";
import { FinalCTA } from "@/components/viralreels/FinalCTA";
import { SocialStrip } from "@/components/viralreels/SocialStrip";
import { WhatsAppFloat } from "@/components/viralreels/WhatsAppFloat";
import { Footer } from "@/components/viralreels/Footer";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-ink-0 text-white antialiased">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Services />
          <CinematicReels />
          <Portfolio />
          <UGC />
          <Stats />
          <About />
          <Testimonials />
          <FAQ />
          <SocialStrip />
          <FinalCTA />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </LanguageProvider>
  );
}
