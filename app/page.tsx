import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import MasalahSolusi from '@/components/MasalahSolusi'
import Portfolio from '@/components/Portfolio'
import TentangCaraKerja from '@/components/TentangCaraKerja'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      {/* Navbar: white card with rounded bottom — top of the "valley" */}
      <Navbar />

      {/*
       * HERO ZONE
       * The teal background (set on <body> via globals.css) IS the hero.
       * The navbar (white, rounded bottom) and the white content card below
       * create the "valley/canyon" visual effect — the hero content lives in
       * the gap between two white surfaces.
       */}
      <HeroSection />

      {/*
       * CONTENT CARD
       * White card with rounded top — bottom of the "valley".
       * All content sections live inside this rounded white surface.
       */}
      <main
        style={{
          background: '#ffffff',
          borderRadius: '2.5rem 2.5rem 0 0',
          marginTop: '-2.5rem',
          position: 'relative',
          zIndex: 10,
        }}
      >

        {/* Stats */}
        <StatsSection />

        {/* Problem / Solution */}
        <MasalahSolusi />

        {/* Portfolio */}
        <Portfolio />

        {/* Services & How We Work */}
        <TentangCaraKerja />

        {/* CTA */}
        <CTASection />

        {/* Footer */}
        <Footer />
      </main>
    </>
  )
}
