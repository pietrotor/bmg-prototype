'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, Home, Building2, LandPlot, Briefcase, Store,
  ArrowRight, ChevronLeft, ChevronRight
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PropertyCard } from '@/components/property-card'
import { BoliviaMap } from '@/components/bolivia-map'
import { HeroSearch } from '@/components/hero-search'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { properties, stats, propertyTypes, executives, departments } from '@/lib/data'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return <span ref={ref}>{count}{suffix}</span>
}

const typeIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Casa: Home,
  Departamento: Building2,
  Terreno: LandPlot,
  Oficina: Briefcase,
  'Local Comercial': Store,
}

const typeImages: Record<string, string> = {
  Casa: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
  Departamento: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
  Terreno: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
  Oficina: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  'Local Comercial': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
}

export default function HomePage() {
  const [gridPage, setGridPage] = useState(0)
  const featured = properties.slice(0, 12)
  const itemsPerPage = 6
  const totalPages = Math.ceil(featured.length / itemsPerPage)
  const currentProperties = featured.slice(gridPage * itemsPerPage, (gridPage + 1) * itemsPerPage)

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Luxury home"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#D4AF37] text-xs sm:text-sm tracking-[3px] uppercase mb-6"
          >
            Plataforma Oficial de Bienes Adjudicados en Bolivia
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight text-balance mb-6"
          >
            Oportunidades inmobiliarias únicas desde las principales instituciones financieras
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg sm:text-xl max-w-3xl mx-auto mb-10"
          >
            Encuentra casas, departamentos, terrenos y más a precios por debajo del mercado
            en los 9 departamentos de Bolivia
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <HeroSearch />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-white/60 animate-bounce-subtle" size={32} />
        </motion.div>
      </section>

      {/* ── Trust Strip ──────────────────────────────── */}
      <section className="bg-white border-b border-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 py-12 lg:py-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="font-serif text-2xl lg:text-[28px] text-[#1A1A1A] leading-snug max-w-lg">
                Más de una década conectando compradores con oportunidades del sector financiero boliviano
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex gap-8 lg:gap-10"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left min-w-0">
                  <p className="font-mono text-2xl lg:text-3xl font-bold text-[#C8102E]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-[#9A9A9A] text-xs mt-0.5 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Featured Properties Grid ─────────────────── */}
      <section className="py-20 lg:py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <p className="text-[#C8102E] text-xs font-semibold tracking-widest uppercase mb-2">Selección destacada</p>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A]">
                Propiedades Destacadas
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-5">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setGridPage(p => Math.max(0, p - 1))}
                  disabled={gridPage === 0}
                  className="w-9 h-9 rounded-full border border-[#E5E5E5] hover:border-[#1A1A1A] text-[#9A9A9A] hover:text-[#1A1A1A] flex items-center justify-center transition-colors disabled:opacity-30 disabled:hover:border-[#E5E5E5] disabled:hover:text-[#9A9A9A]"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-xs text-[#9A9A9A] font-mono tabular-nums w-12 text-center">
                  {gridPage + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setGridPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={gridPage === totalPages - 1}
                  className="w-9 h-9 rounded-full border border-[#E5E5E5] hover:border-[#1A1A1A] text-[#9A9A9A] hover:text-[#1A1A1A] flex items-center justify-center transition-colors disabled:opacity-30 disabled:hover:border-[#E5E5E5] disabled:hover:text-[#9A9A9A]"
                  aria-label="Siguiente"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <Link
                href="/propiedades"
                className="text-sm font-medium text-[#C8102E] hover:text-[#A00D24] flex items-center gap-1 transition-colors"
              >
                Ver todas
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={gridPage}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {currentProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 sm:hidden">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGridPage(p => Math.max(0, p - 1))}
                disabled={gridPage === 0}
                className="w-8 h-8 rounded-full border border-[#E5E5E5] text-[#9A9A9A] flex items-center justify-center disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs text-[#9A9A9A] font-mono">{gridPage + 1}/{totalPages}</span>
              <button
                onClick={() => setGridPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={gridPage === totalPages - 1}
                className="w-8 h-8 rounded-full border border-[#E5E5E5] text-[#9A9A9A] flex items-center justify-center disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <Link
              href="/propiedades"
              className="text-sm font-medium text-[#C8102E] flex items-center gap-1"
            >
              Ver todas <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bolivia Map ──────────────────────────────── */}
      <BoliviaMap />

      {/* ── Property Types ───────────────────────────── */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-[#C8102E] text-xs font-semibold tracking-widest uppercase mb-2">Categorías</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A]">Explora por Tipo de Inmueble</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {propertyTypes.map((type, index) => {
              const Icon = typeIcons[type.name]
              const img = typeImages[type.name]
              return (
                <motion.div
                  key={type.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={`/propiedades?type=${encodeURIComponent(type.name)}`}
                    className="group relative block aspect-[4/5] rounded-xl overflow-hidden"
                  >
                    <Image
                      src={img}
                      alt={type.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      {Icon && <Icon size={20} className="text-white/70 mb-1.5" />}
                      <h3 className="font-semibold text-white text-[15px] leading-tight">{type.name}</h3>
                      <p className="text-white/60 text-xs mt-0.5">{type.count} propiedades</p>
                    </div>
                    <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-xl transition-colors duration-300" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────── */}
      <section id="como-funciona" className="py-20 lg:py-24 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[#C8102E] text-xs font-semibold tracking-widest uppercase mb-2">Proceso simple</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A]">¿Cómo funciona?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-0 md:gap-0">
            {[
              {
                num: '01',
                title: 'Explora el catálogo',
                desc: 'Filtra por ubicación, tipo de inmueble y rango de precio. Cada propiedad incluye fotos, documentos y detalles del banco emisor.',
              },
              {
                num: '02',
                title: 'Contacta a tu ejecutivo',
                desc: 'Cada departamento de Bolivia tiene un ejecutivo BMG asignado. Comunícate por WhatsApp, teléfono o formulario.',
              },
              {
                num: '03',
                title: 'Adquiere tu propiedad',
                desc: 'Accede a financiamiento preferencial directo con la institución financiera y concreta la compra con respaldo bancario.',
              }
            ].map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="relative p-6 lg:p-8 md:border-l md:first:border-l-0 border-[#E5E5E5] border-t md:border-t-0 first:border-t-0"
              >
                <span className="font-serif text-5xl lg:text-6xl text-[#F0F0F0] leading-none select-none">{step.num}</span>
                <h3 className="font-semibold text-lg text-[#1A1A1A] mt-2 mb-2">{step.title}</h3>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Executive Agents ─────────────────────────── */}
      <section id="ejecutivos" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
          >
            <div>
              <p className="text-[#C8102E] text-xs font-semibold tracking-widest uppercase mb-2">Equipo regional</p>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A]">Nuestros Ejecutivos</h2>
            </div>
            <p className="text-[#9A9A9A] text-sm max-w-md lg:text-right">
              Un ejecutivo comercial asignado en cada uno de los 9 departamentos de Bolivia para atención personalizada.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {executives.slice(0, 6).map((exec, index) => (
              <motion.div
                key={exec.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-[#FAFAFA] rounded-xl p-4 hover:bg-[#F5F5F5] transition-colors duration-200"
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white">
                  <Image src={exec.image} alt={exec.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-[#1A1A1A] truncate">{exec.name}</p>
                  <p className="text-xs text-[#9A9A9A]">{exec.department} — {exec.properties} propiedades</p>
                </div>
                <a
                  href={`https://wa.me/591${exec.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center transition-colors"
                  aria-label={`WhatsApp ${exec.name}`}
                >
                  <WhatsAppIcon size={15} />
                </a>
              </motion.div>
            ))}
          </div>

          {executives.length > 6 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-4 flex gap-3 overflow-x-auto pb-2"
              style={{ scrollbarWidth: 'none' }}
            >
              {executives.slice(6).map((exec) => (
                <div
                  key={exec.name}
                  className="flex-shrink-0 flex items-center gap-3 bg-[#FAFAFA] rounded-lg px-4 py-3"
                >
                  <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                    <Image src={exec.image} alt={exec.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] whitespace-nowrap">{exec.name}</p>
                    <p className="text-xs text-[#9A9A9A]">{exec.department}</p>
                  </div>
                  <a
                    href={`https://wa.me/591${exec.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 flex-shrink-0 w-7 h-7 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center transition-colors"
                    aria-label={`WhatsApp ${exec.name}`}
                  >
                    <WhatsAppIcon size={12} />
                  </a>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section id="contacto" className="relative py-16 lg:py-20 bg-[#1A1A1A] overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#C8102E]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-3">No te pierdas nada</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-white mb-3">
              ¿Buscas algo específico?
            </h2>
            <p className="text-white/40 text-sm mb-8 max-w-md mx-auto">
              Regístrate y recibe alertas cuando aparezcan propiedades que coincidan con tus criterios
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 bg-white/[0.07] border border-white/10 rounded-lg text-white placeholder-white/25 px-4 py-3 text-sm focus:outline-none focus:border-white/25 transition-colors"
              />
              <div className="relative flex-1 sm:max-w-[180px]">
                <select className="w-full bg-white/[0.07] border border-white/10 rounded-lg text-white px-4 py-3 text-sm appearance-none cursor-pointer focus:outline-none focus:border-white/25 transition-colors">
                  <option value="" className="text-[#1A1A1A]">Departamento</option>
                  {departments.map(d => (
                    <option key={d.name} value={d.name} className="text-[#1A1A1A]">{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" size={16} />
              </div>
              <button
                type="submit"
                className="bg-[#C8102E] hover:bg-[#A00D24] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
              >
                Activar Alertas
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
