import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import VideoShowcase from '@/components/sections/VideoShowcase'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-brand-dark min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <VideoShowcase />
      <Stats />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}
