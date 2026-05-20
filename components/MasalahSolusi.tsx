'use client'

import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp } from 'lucide-react'

const transformasi = [
  {
    before: {
      icon: '😓',
      title: 'Susah dapat klien baru',
      desc: 'Calon klien ragu dan pergi karena tidak menemukan kehadiran digital yang meyakinkan.',
    },
    after: {
      icon: '🚀',
      title: 'Klien datang sendiri',
      desc: 'Website profesional bekerja 24/7 menarik prospek berkualitas bahkan saat Anda tidur.',
    },
  },
  {
    before: {
      icon: '🤝',
      title: 'Sulit bersaing di pasar',
      desc: 'Kompetitor terlihat lebih besar dan lebih dipercaya hanya karena tampilan digital mereka.',
    },
    after: {
      icon: '👑',
      title: 'Tampil dominan di industri',
      desc: 'Brand Anda terlihat sekelas perusahaan besar, membangun kepercayaan sejak kesan pertama.',
    },
  },
  {
    before: {
      icon: '📉',
      title: 'Negosiasi harga selalu alot',
      desc: 'Klien menawar terlalu rendah karena profesionalitas bisnis Anda belum terbukti secara visual.',
    },
    after: {
      icon: '💰',
      title: 'Harga jual lebih tinggi',
      desc: 'Portofolio dan presentasi digital yang kuat memberi Anda posisi tawar yang jauh lebih baik.',
    },
  },
  {
    before: {
      icon: '😴',
      title: 'Bergantung pada referral saja',
      desc: 'Bisnis stagnan karena pertumbuhannya hanya mengandalkan mulut ke mulut dari pelanggan lama.',
    },
    after: {
      icon: '🌐',
      title: 'Jangkauan tanpa batas geografis',
      desc: 'Produk dan layanan Anda bisa ditemukan oleh siapapun, dari manapun, kapanpun.',
    },
  },
]

export default function MasalahSolusi() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">Sebelum &amp; Sesudah</span>
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Apa yang Berubah
            <br />
            Setelah Punya Digital Presence?
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-lg mx-auto leading-relaxed">
            Bukan sekadar punya website — ini tentang bagaimana bisnis Anda
            dipersepsikan dan dipercaya oleh dunia luar.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {transformasi.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
            >
              {/* Before */}
              <div className="p-5 bg-red-50/60 border-b border-red-100/60 flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center flex-shrink-0 text-lg">
                  {item.before.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown size={13} className="text-red-400" />
                    <span className="text-xs font-semibold text-red-400 uppercase tracking-wide">Tanpa website</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 mb-1">{item.before.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.before.desc}</p>
                </div>
              </div>

              {/* After */}
              <div className="p-5 bg-emerald-50/50 flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0 text-lg">
                  {item.after.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={13} className="text-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wide">Dengan website</span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 mb-1">{item.after.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.after.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 rounded-3xl p-8 md:p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #EEF7F8 0%, #D4EDEF 100%)' }}
        >
          <p
            className="text-xl md:text-2xl font-bold text-gray-900 mb-2"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Bisnis Anda layak tampil profesional.
          </p>
          <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
            Bergabung bersama puluhan bisnis yang sudah merasakan bedanya punya digital presence yang kuat.
          </p>
          <a
            href="https://wa.me/6285159447561"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            Mulai Konsultasi Gratis
          </a>
        </motion.div>
      </div>
    </section>
  )
}
