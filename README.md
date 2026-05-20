# Webbisa 🌐

> Jasa pembuatan Website, SaaS, dan Aplikasi Mobile hingga Desktop

Modern Next.js landing page dengan UI/UX elegan.

## Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS v3
- **Animasi**: Framer Motion 11
- **Font**: Syne (display) + DM Sans (body)
- **Icons**: Lucide React

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server
npm run dev
# → buka http://localhost:3000

# 3. Build production
npm run build
npm start
```

## Struktur

```
webbisa/
├── app/
│   ├── layout.tsx        # Root layout + fonts
│   ├── page.tsx          # Main page (import semua section)
│   └── globals.css       # Global styles + CSS variables
│
├── components/
│   ├── Navbar.tsx         # Floating navbar (valley top)
│   ├── HeroSection.tsx    # Hero dengan teal background
│   ├── ClientLogos.tsx    # Logo klien
│   ├── StatsSection.tsx   # Statistik dengan counter animasi
│   ├── MasalahSolusi.tsx  # Problem & Solution
│   ├── Portfolio.tsx      # Grid 4 website dengan screenshot
│   ├── TentangCaraKerja.tsx  # Layanan + 4-step process
│   ├── CTASection.tsx     # Call to action
│   ├── Footer.tsx         # Footer lengkap
│   └── FloatingActions.tsx  # WhatsApp button + scroll progress
│
├── next.config.ts         # Image domains config
├── tailwind.config.ts     # Tailwind custom colors + fonts
└── package.json
```

## Kustomisasi

### Nomor WhatsApp
Cari dan ganti `6285159447561` dengan nomor WhatsApp bisnis Anda di:
- `components/Navbar.tsx`
- `components/CTASection.tsx`
- `components/FloatingActions.tsx`
- `components/Footer.tsx`

### Email
Ganti `hello@webbisa.com` di `components/Footer.tsx`

### Portfolio Websites
Di `components/Portfolio.tsx`, ganti URL dengan website klien Anda.
Screenshot otomatis diambil via `image.thum.io`.

### Warna Brand
Di `app/globals.css`, ubah variabel:
```css
--hero-bg: #5B9DA6;  /* warna utama teal */
--hero-dark: #3D7F88; /* teal lebih gelap */
```

## Desain: Valley Effect

Efek "lembah" antara navbar dan section konten:
- Background halaman = teal (warna hero)
- Navbar putih dengan `border-radius` bawah (squircle)
- Section konten putih dengan `border-radius` atas
- Konten hero "mengambang" di antara dua kartu putih
