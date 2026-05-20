'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const layanan = [
  {
    title: 'Website Profesional',
    desc: 'Landing page, company profile, e-commerce, portal berita, dan website bisnis lainnya dengan desain modern dan performa tinggi.',
  },
  {
    title: 'SaaS & Web App',
    desc: 'Platform SaaS, dashboard admin, sistem manajemen, dan aplikasi web kompleks yang skalabel dan aman.',
  },
  {
    title: 'Aplikasi Mobile',
    desc: 'Aplikasi iOS dan Android native maupun cross-platform (React Native / Flutter) yang cepat dan intuitif.',
  },
  {
    title: 'Aplikasi Desktop',
    desc: 'Software desktop untuk Windows, macOS, dan Linux menggunakan Electron atau teknologi modern lainnya.',
  },
]

const steps = [
  {
    num: '01',
    title: 'Konsultasi Gratis',
    desc: 'Kami dengarkan kebutuhan bisnis Anda. Diskusi mendalam untuk memahami tujuan, target pengguna, dan budget proyek.',
  },
  {
    num: '02',
    title: 'Desain UI/UX',
    desc: 'Tim desainer kami merancang wireframe dan prototype yang indah. Anda approve sebelum masuk ke tahap pengembangan.',
  },
  {
    num: '03',
    title: 'Pengembangan',
    desc: 'Developer berpengalaman membangun produk dengan teknologi terkini. Update progress transparan setiap minggu.',
  },
  {
    num: '04',
    title: 'Peluncuran & Support',
    desc: 'Deploy ke server, testing menyeluruh, lalu go live! Kami tetap mendampingi 3 bulan pasca peluncuran.',
  },
]

export default function TentangCaraKerja() {
  return (
    <>
      {/* LAYANAN SECTION */}
      <section id="tentang" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="section-label">Layanan Kami</span>
              <h2
                className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-5 leading-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                Semua Kebutuhan
                <br />
                Digital Anda
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                Dari landing page sederhana hingga platform SaaS enterprise, kami memiliki
                keahlian untuk membangun apapun yang Anda butuhkan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {layanan.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-gray-200 hover:bg-white hover:shadow-md transition-all duration-300"
                  >
                    <h3
                      className="font-bold text-sm text-gray-800 mb-1"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{ aspectRatio: '3/4' }}>
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&auto=format&fit=crop&q=85"
                  alt="Tim webbisa bekerja"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 50%)' }}
                />
              </div>  
            </motion.div>
          </div>
        </div>
      </section>

      {/* CARA KERJA SECTION */}
      <section id="cara-kerja" className="py-16 md:py-24 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="section-label">Cara Kerja</span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-tight"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Proses Sederhana,
              <br />
              Hasil Luar Biasa
            </h2>
            <p className="text-gray-500 mt-4 text-base max-w-xl mx-auto">
              Kami punya alur kerja yang teruji untuk memastikan setiap proyek selesai tepat waktu dan sesuai ekspektasi.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="step-item group relative"
              >
                {/* Connector line (not last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gray-200 z-0"
                    style={{ width: 'calc(100% - 2rem)', left: 'calc(50% + 1.5rem)' }}
                  />
                )}

                <div className="relative z-10 bg-white rounded-3xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 h-full">
                  {/* Step number */}
                  <div className="step-number mb-2">{step.num}</div>

                  {/* Step indicator dot */}
                  <div
                    className="w-2 h-2 rounded-full mb-4"
                    style={{ background: 'var(--hero-bg)' }}
                  />

                  <h3
                    className="font-bold text-base text-gray-800 mb-2"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
