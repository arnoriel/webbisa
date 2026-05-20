'use client'

import { motion } from 'framer-motion'

const logos = [
  { name: 'SunnahMktg', icon: '☀️' },
  { name: 'Benvenuto', icon: '🍕' },
  { name: 'De Revuelo', icon: '✈️' },
  { name: 'PartnerHaus', icon: '🏠' },
  { name: 'TechBuild', icon: '⚡' },
  { name: 'LaunchPad', icon: '🚀' },
]

export default function ClientLogos() {
  return (
    <div className="py-10 md:py-12 border-b border-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 md:px-12"
      >
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-7">
          Dipercaya Oleh
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {logos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-default"
            >
              <span className="text-lg">{logo.icon}</span>
              <span
                className="font-semibold text-sm md:text-base tracking-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
