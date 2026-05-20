'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      className="relative pb-0 overflow-hidden gradient-hero"
      style={{ minHeight: '100vh' }}
    >
      {/* Hero image — starts from very top, bleeds edge-to-edge on the right */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div className="relative w-full h-full" style={{ borderRadius: '2rem 0 0 2rem', overflow: 'hidden' }}>
          <Image
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&auto=format&fit=crop&q=85"
            alt="Modern web design workspace"
            fill
            priority
            className="object-cover object-left"
            style={{ opacity: 0.45 }}
          />
          {/* Gradient overlay left */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, #5B9DA6 0%, #5B9DA6 15%, transparent 55%)',
            }}
          />
          {/* Gradient overlay bottom */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, #5B9DA6 0%, transparent 60%)',
            }}
          />
          {/* Gradient overlay top — softens the very top edge behind the navbar */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, #5B9DA6 0%, transparent 25%)',
            }}
          />
        </div>
      </div>

      {/* Decorative circles */}
      <div
        className="absolute top-32 right-[12%] w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-20 right-[25%] w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Content — pt-36 gives clearance below the floating navbar pill */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center"
        style={{ minHeight: '100vh', paddingTop: '7rem', paddingBottom: '4rem' }}
      >
        <div className="max-w-2xl">
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-white leading-[1.05] mb-5"
            style={{
              fontFamily: 'var(--font-plus-jakarta)',
              fontWeight: 800,
              fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            }}
          >
            Kami Bangun
            <br />
            Digital Masa
            <br />
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>Depan</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-md"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Jasa pembuatan Website, SaaS, dan Aplikasi Mobile hingga Desktop
            profesional. Cepat, modern, dan menghasilkan untuk bisnis Anda.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#portofolio" className="btn-primary text-sm">
              Lihat Portofolio
              <ArrowRight size={15} />
            </a>
            <a href="#layanan" className="btn-outline text-sm">
              Lihat Layanan
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-8 mt-12 pt-8 border-t border-white/20"
          >
            {[
              { num: '50+', label: 'Proyek Selesai' },
              { num: '30+', label: 'Klien Puas' },
              { num: '5+', label: 'Tahun Pengalaman' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-2xl md:text-3xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {stat.num}
                </div>
                <div className="text-xs text-white/55 mt-0.5 uppercase tracking-wide font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}