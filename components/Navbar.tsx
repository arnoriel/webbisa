'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Rocket } from 'lucide-react'
import Link from 'next/link'

const navLinks = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5">
      {/* Desktop Navbar — pure black pill, no outer background */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:flex items-center gap-1 px-2 py-2 shadow-2xl"
        style={{
          background: '#0F172A',
          borderRadius: '9999px',
        }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
          >
            {link.label}
          </Link>
        ))}

        {/* Divider */}
        <div className="w-px h-5 bg-white/15 mx-1" />

        {/* Mulai Proyek inside the pill */}
        <a
          href="https://wa.me/6285159447561"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white rounded-full transition-all duration-300 hover:shadow-lg hover:brightness-110"
          style={{ background: 'var(--hero-bg)' }}
        >
          <Rocket size={13} />
          Mulai Proyek
        </a>
      </motion.nav>

      {/* Mobile Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden flex items-center gap-2 px-3 py-2 shadow-2xl"
        style={{
          background: '#0F172A',
          borderRadius: '9999px',
        }}
      >
        <span className="text-white font-semibold text-sm px-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
          Menu
        </span>
        <button
          onClick={() => setOpen(!open)}
          className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 left-4 right-4 rounded-2xl shadow-2xl overflow-hidden"
            style={{ background: '#0F172A' }}
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/6285159447561"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-2.5 text-sm font-semibold text-white rounded-xl text-center flex items-center justify-center gap-2"
                style={{ background: 'var(--hero-bg)' }}
              >
                <Rocket size={13} />
                Mulai Proyek
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}