'use client'

import { motion } from 'framer-motion'
import { images } from '@/config/images'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${images.hero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/65 to-forest-900/85" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Tucán emblem */}
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-cream-200/30 mb-8">
            <img
              src="/images/logo.jpg"
              alt="Medrado Café"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Brand name */}
          <h1 className="font-display font-black text-[4rem] sm:text-8xl md:text-9xl text-cream-100 leading-none tracking-tight mb-6">
            MEDRADO
          </h1>

          {/* Tagline */}
          <div className="flex items-center gap-5 mb-10">
            <div className="w-10 h-px bg-sun-400/70" />
            <p className="font-serif italic text-cream-300 text-lg md:text-xl">
              Tomate tu tiempo.
            </p>
            <div className="w-10 h-px bg-sun-400/70" />
          </div>

          <p className="font-sans text-xs tracking-[0.3em] uppercase text-cream-400/70 mb-10">
            Specialty coffee · Pastelería · Buenos Aires
          </p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <a href="#menu" className="btn-sun">
              Ver Menú
            </a>
            <a href="#locales" className="btn-outline">
              Encontranos
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <div className="w-5 h-8 border border-cream-300/40 rounded-full flex justify-center pt-1.5">
          <div className="w-0.5 h-2 bg-cream-300/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
