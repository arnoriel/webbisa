'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Mail, ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center"
          style={{ background: 'linear-gradient(135deg, #4E8E98 0%, #5B9DA6 50%, #6BADB6 100%)' }}
        >
          {/* Background decoration */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
          />

          {/* Decorative grid dots */}
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-4"
            >
              Mulai Sekarang
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Siap Memulai
              <br />
              Proyek Digital Anda?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-white/75 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Konsultasi gratis, tanpa komitmen. Ceritakan kebutuhan Anda dan kami siap
              bantu wujudkan dalam waktu yang efisien.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a
                href="https://wa.me/6285159447561?text=Halo%20Webbisa%2C%20saya%20ingin%20konsultasi%20proyek%20digital."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white font-semibold text-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                style={{ color: 'var(--hero-bg)' }}
              >
                <MessageCircle size={16} />
                Chat via WhatsApp
                <ArrowRight size={14} />
              </a>

              <a
                href="mailto:hello@webbisa.com"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  color: 'white',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <Mail size={16} />
                Kirim Email
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex flex-wrap justify-center gap-6 text-white/60 text-xs"
            >
              {['✓ Konsultasi Gratis', '✓ Estimasi Transparan', '✓ Support 3 Bulan', '✓ Garansi Revisi'].map(
                (item) => (
                  <span key={item} className="font-medium">
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
