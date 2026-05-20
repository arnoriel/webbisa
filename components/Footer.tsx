'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Twitter, Instagram, Linkedin, Github, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  Layanan: [
    { label: 'Website Profesional', href: '#layanan' },
    { label: 'SaaS & Web App', href: '#layanan' },
    { label: 'Aplikasi Mobile', href: '#layanan' },
    { label: 'Aplikasi Desktop', href: '#layanan' },
    { label: 'UI/UX Design', href: '#layanan' },
  ],
  Perusahaan: [
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Cara Kerja', href: '#cara-kerja' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Blog', href: '#' },
    { label: 'Karir', href: '#' },
  ],
  Dukungan: [
    { label: 'FAQ', href: '#' },
    { label: 'Kontak', href: '#' },
    { label: 'Kebijakan Privasi', href: '#' },
    { label: 'Syarat & Ketentuan', href: '#' },
  ],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-14 md:py-16 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8 border-b border-white/10"
        >
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-base font-bold"
                style={{ background: 'var(--hero-bg)' }}
              >
                W
              </div>
              <span
                className="text-xl font-bold"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                webbisa<span style={{ color: 'var(--hero-bg)' }}>.</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Jasa pembuatan Website, SaaS, dan Aplikasi Mobile hingga Desktop yang
              profesional, modern, dan menghasilkan.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-2">
              <a href="https://wa.me/6285159447561" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
                <span>📱</span>
                <span>+62 812-3456-7890</span>
              </a>
              <a href="mailto:hello@webbisa.com" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
                <span>📧</span>
                <span>hello@webbisa.com</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <span>📍</span>
                <span>Jakarta, Indonesia</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all duration-200 hover:bg-white/10"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <div key={category}>
              <h4
                className="text-sm font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/30 text-xs"
        >
          <p>© {new Date().getFullYear()} Webbisa. Semua hak cipta dilindungi.</p>
          <p className="flex items-center gap-1">
            Dibangun dengan
            <span className="text-red-400">♥</span>
            di Indonesia
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
