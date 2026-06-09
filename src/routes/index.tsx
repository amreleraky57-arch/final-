import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { VideoShowcase } from "@/components/site/VideoShowcase";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Viral Reel | Content Creation & UGC Agency" },
      {
        name: "description",
        content:
          "Viral Reel helps brands grow through storytelling, viral content, UGC production, and social media strategies that drive real business results.",
      },
      { property: "og:title", content: "Viral Reel | Content Creation & UGC Agency" },
      {
        property: "og:description",
        content:
          "Storytelling, viral content, UGC and social strategies that drive attention, trust and sales.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <VideoShowcase />
        <Stats />
        <About />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
