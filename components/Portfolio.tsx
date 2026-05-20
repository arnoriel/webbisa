'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    url: 'https://thesunnahmarketing.com',
    name: 'The Sunnah Marketing',
    category: 'Marketing Platform',
    desc: 'Platform marketing digital berbasis nilai Islami untuk bisnis Muslim.',
    accent: '#3D7F88',
    bg: 'linear-gradient(135deg, #0f2027 0%, #2c5364 100%)',
    icon: '☪️',
  },
  {
    url: 'https://benvenuto-beta.vercel.app',
    name: 'Benvenuto',
    category: 'Restaurant App',
    desc: 'Aplikasi pemesanan restoran modern dengan pengalaman pengguna yang elegan.',
    accent: '#c0392b',
    bg: 'linear-gradient(135deg, #1a0a00 0%, #5c1a00 100%)',
    icon: '🍽️',
  },
  {
    url: 'https://derevuelo.vercel.app',
    name: 'De Revuelo',
    category: 'Travel Platform',
    desc: 'Platform perjalanan yang membantu pengguna menemukan destinasi impian mereka.',
    accent: '#2980b9',
    bg: 'linear-gradient(135deg, #0a1628 0%, #1a3a5c 100%)',
    icon: '✈️',
  },
  {
    url: 'https://partnerhaus.vercel.app',
    name: 'PartnerHaus',
    category: 'Real Estate',
    desc: 'Platform properti modern untuk pencarian rumah dan investasi real estate.',
    accent: '#8e44ad',
    bg: 'linear-gradient(135deg, #0d0014 0%, #2d1b4e 100%)',
    icon: '🏠',
  },
]

function PortfolioCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const encodedUrl = encodeURIComponent(project.url)
  const screenshotSrc = `https://s.wordpress.com/mshots/v1/${encodedUrl}?w=1200&h=750`

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="portfolio-card group block rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm"
    >
      {/* Screenshot area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
        {/* Browser bar mockup */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white rounded-full px-3 py-1 text-xs text-gray-400 truncate border border-gray-200">
            {project.url.replace('https://', '')}
          </div>
        </div>

        {/* Screenshot via WordPress mshots — free, no auth needed */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screenshotSrc}
          alt={`Screenshot ${project.name}`}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          style={{ paddingTop: '36px' }}
          loading="lazy"
          onError={(e) => {
            // Fallback: show gradient card
            const target = e.currentTarget as HTMLImageElement
            target.style.display = 'none'
            const fallback = target.nextElementSibling as HTMLElement
            if (fallback) fallback.style.display = 'flex'
          }}
        />

        {/* Fallback gradient card (shown if screenshot fails) */}
        <div
          className="absolute inset-0 items-center justify-center flex-col gap-3"
          style={{
            display: 'none',
            background: project.bg,
            paddingTop: '36px',
          }}
        >
          <span style={{ fontSize: '3rem' }}>{project.icon}</span>
          <span className="text-white/70 text-sm font-medium">{project.url.replace('https://', '')}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <div className="bg-white rounded-full px-5 py-2.5 text-sm font-semibold flex items-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
            Buka Website <ExternalLink size={14} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: 'var(--hero-bg)' }}
            >
              {project.category}
            </span>
            <h3
              className="text-base font-bold text-gray-900 mt-1"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              {project.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{project.desc}</p>
          </div>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'var(--hero-bg)' }}
          >
            <ExternalLink size={14} className="text-white" />
          </div>
        </div>
      </div>
    </motion.a>
  )
}

export default function Portfolio() {
  return (
    <section id="portofolio" className="py-16 md:py-24 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <span className="section-label">Portofolio</span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-tight"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Proyek yang Sudah
              <br />
              Kami Bangun
            </h2>
          </div>
          <a
            href="https://wa.me/6285159447561"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-200"
            style={{ color: 'var(--hero-bg)' }}
          >
            Lihat semua proyek <ExternalLink size={14} />
          </a>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
          {projects.map((project, i) => (
            <PortfolioCard key={project.url} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
