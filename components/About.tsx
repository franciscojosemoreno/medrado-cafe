'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { images } from '@/config/images'
import { siteConfig } from '@/config/site'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 md:py-36 bg-cream-200">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <img
              src={images.about}
              alt="Interior Medrado Café"
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-forest-800 -z-10 pointer-events-none" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <span className="section-label">Nuestra Historia</span>
            <h2 className="section-title mb-8">
              Un lugar donde<br />el tiempo vale.
            </h2>

            <div className="space-y-4 text-[#1A2E1A] font-sans text-base leading-relaxed mb-8">
              <p>
                Medrado nació con la convicción de que el café puede ser una experiencia,
                no solo una rutina. Specialty coffee de origen, pastelería artesanal y platos
                de autor pensados para que te quedes un rato más.
              </p>
              <p>
                Dos locales en Buenos Aires — Caballito y Cañitas — con el mismo espíritu:
                un espacio cuidado, producto impecable y el tiempo que necesitás para disfrutarlo.
              </p>
            </div>

            {/* Motto */}
            <p className="font-serif italic text-forest-700 text-lg mb-10 border-l-2 border-sun-400 pl-5">
              &ldquo;{siteConfig.motto}&rdquo;
            </p>

            {/* Pet Friendly badge */}
            <div className="flex items-center gap-4 bg-forest-800 text-cream-200 px-6 py-4 w-fit">
              <img
                src={images.petFriendly}
                alt="Pet Friendly"
                className="w-12 h-12 object-cover rounded-full flex-none"
              />
              <div>
                <p className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-sun-400 mb-0.5">
                  Pet Friendly
                </p>
                <p className="font-sans text-sm text-cream-300">
                  Tus mascotas son bienvenidas.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
