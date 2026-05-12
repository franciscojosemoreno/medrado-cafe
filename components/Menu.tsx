'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FileText } from 'lucide-react'
import { menuData } from '@/data/menu'
import { images } from '@/config/images'

const pdfMap: Record<string, string> = {
  caballito: images.caballitoPdf,
  canitas:   images.canitasPdf,
}

export default function Menu() {
  const [activeLoc, setActiveLoc] = useState('caballito')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const active = menuData.find((l) => l.id === activeLoc)!

  return (
    <section id="menu" ref={ref} className="py-24 md:py-36 bg-cream-100">
      <div className="container-custom">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Nuestra Carta</span>
          <h2 className="section-title">Menú</h2>
        </motion.div>

        {/* Location tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex border-2 border-forest-800">
            {menuData.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLoc(loc.id)}
                className={`px-5 md:px-10 py-3 font-sans text-xs font-bold tracking-[0.2em] uppercase transition-all ${
                  activeLoc === loc.id
                    ? 'bg-forest-800 text-cream-200'
                    : 'text-forest-800 hover:bg-forest-800/10'
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeLoc}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="border-2 border-forest-800 p-10 md:p-14 bg-white">
              <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-forest-700 mb-4 flex justify-center">
                Medrado {active.label}
              </span>
              <h3 className="font-display font-bold text-4xl text-forest-900 mb-4">
                Our Menu
              </h3>
              <p className="font-serif italic text-forest-600 mb-2">
                Todo hecho con amor y producto de calidad.
              </p>
              <p className="font-sans text-sm text-[#3A5A3A] mb-8">
                Specialty coffee, pastelería artesanal y mucho más.
              </p>

              {/* Category tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {active.categories.map((cat) => (
                  <span
                    key={cat}
                    className="border border-forest-800 text-forest-800 font-sans text-xs font-bold tracking-widest uppercase px-3 py-1"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* PDF CTA */}
              <a
                href={pdfMap[activeLoc]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 btn-primary"
              >
                <FileText size={16} />
                Ver Menú Completo
              </a>

              <p className="font-sans text-xs text-[#6A8A6A] mt-4">
                Abre el menú en PDF
              </p>
            </div>

            {/* Featured */}
            <div className="mt-6 bg-forest-800 text-cream-200 p-6 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-sun-400 block mb-1">
                  {active.featured.label}
                </span>
                <p className="font-display font-bold text-2xl">{active.featured.name}</p>
              </div>
              <span className="font-serif italic text-cream-300 text-sm text-right">
                {active.featured.sub}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
