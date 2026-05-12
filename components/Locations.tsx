'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function Locations() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="locales" ref={ref} className="py-24 md:py-36 bg-cream-200">
      <div className="container-custom">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Encontranos</span>
          <h2 className="section-title">Nuestros Locales</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {siteConfig.locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              className="bg-white overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.7 }}
            >
              {/* Map */}
              <div className="h-56 bg-cream-300 overflow-hidden">
                <iframe
                  src={loc.mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mapa ${loc.name}`}
                />
              </div>

              {/* Info */}
              <div className="p-7">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display font-bold text-2xl text-forest-900">{loc.name}</h3>
                  <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase bg-forest-800 text-sun-400 px-3 py-1">
                    {loc.label}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="text-forest-700 mt-0.5 flex-none" />
                    <div>
                      <p className="font-sans text-sm font-semibold text-forest-900">{loc.address}</p>
                      <p className="font-sans text-sm text-forest-600">{loc.neighborhood}</p>
                    </div>
                  </div>

                  {loc.hours.map((h, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <Clock size={15} className="text-forest-700 flex-none" />
                      <p className="font-sans text-sm text-forest-800">
                        <span className="font-semibold">{h.days}</span>
                        {` · ${h.time}`}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans text-xs font-bold tracking-[0.2em] uppercase text-forest-800 hover:text-forest-600 transition-colors"
                >
                  <MapPin size={13} />
                  Cómo llegar ↗
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
