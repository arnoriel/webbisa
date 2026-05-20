'use client'

import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface CounterProps {
  target: number
  suffix?: string
}

function AnimatedCounter({ target, suffix = '' }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const count = useMotionValue(0)
  const spring = useSpring(count, { duration: 2000, bounce: 0 })

  useEffect(() => {
    if (isInView) {
      animate(count, target, { duration: 2, ease: 'easeOut' })
    }
  }, [isInView, count, target])

  useEffect(() => {
    return spring.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = Math.round(v).toString()
      }
    })
  }, [spring])

  return (
    <span>
      <span ref={ref}>0</span>
      {suffix}
    </span>
  )
}

const stats = [
  {
    num: 50,
    suffix: '+',
    label: 'Proyek Selesai',
    desc: 'Website, aplikasi, dan platform SaaS yang berhasil kami bangun dan luncurkan untuk klien.',
  },
  {
    num: 30,
    suffix: '+',
    label: 'Klien Puas',
    desc: 'Bisnis dari berbagai industri mempercayakan transformasi digital mereka kepada kami.',
  },
  {
    num: 3,
    suffix: '+',
    label: 'Tahun Pengalaman',
    desc: 'Mengembangkan solusi digital yang terukur, cepat, dan siap pakai untuk pasar lokal maupun global.',
  },
]

export default function StatsSection() {
  return (
    <div id="layanan" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="stat-card rounded-2xl p-6 md:p-7 bg-gray-50 border border-gray-100"
          >
            <div
              className="text-4xl md:text-5xl font-bold mb-1"
              style={{ fontFamily: 'var(--font-plus-jakarta)', color: 'var(--hero-bg)' }}
            >
              <AnimatedCounter target={stat.num} suffix={stat.suffix} />
            </div>
            <div
              className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3"
              style={{ letterSpacing: '0.12em' }}
            >
              {stat.label}
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">{stat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
