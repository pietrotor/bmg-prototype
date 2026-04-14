'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { 
  Search, ChevronDown, Home, Building2, LandPlot, Briefcase, Store,
  Phone, MessageCircle, ArrowRight, Mail, ChevronLeft, ChevronRight
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PropertyCard } from '@/components/property-card'
import { BoliviaMap } from '@/components/bolivia-map'
import { properties, stats, propertyTypes, executives, departments } from '@/lib/data'

// Animated Counter Component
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

  return (
    <span ref={ref} className="font-serif text-5xl lg:text-6xl text-[#C8102E]">
      {count}{suffix}
    </span>
  )
}

// Property Type Icons
const typeIcons: Record<string, React.ReactNode> = {
  'Casa': <Home size={32} />,
  'Departamento': <Building2 size={32} />,
  'Terreno': <LandPlot size={32} />,
  'Oficina': <Briefcase size={32} />,
  'Local Comercial': <Store size={32} />,
}

export default function HomePage() {
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Luxury home"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        {/* Hero Content */}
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

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-6 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Department */}
              <div className="relative">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full bg-white/10 border border-white/30 text-white px-4 py-3 appearance-none cursor-pointer focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="" className="text-[#1A1A1A]">Departamento</option>
                  {departments.map(d => (
                    <option key={d.name} value={d.name} className="text-[#1A1A1A]">{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" size={18} />
              </div>

              {/* Type */}
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-white/10 border border-white/30 text-white px-4 py-3 appearance-none cursor-pointer focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="" className="text-[#1A1A1A]">Tipo de Inmueble</option>
                  {propertyTypes.map(t => (
                    <option key={t.name} value={t.name} className="text-[#1A1A1A]">{t.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" size={18} />
              </div>

              {/* Price Min */}
              <div>
                <input
                  type="text"
                  placeholder="Precio mín. (USD)"
                  className="w-full bg-white/10 border border-white/30 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Price Max */}
              <div>
                <input
                  type="text"
                  placeholder="Precio máx. (USD)"
                  className="w-full bg-white/10 border border-white/30 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Search Button */}
              <Link
                href={`/propiedades${selectedDepartment ? `?department=${selectedDepartment}` : ''}${selectedType ? `${selectedDepartment ? '&' : '?'}type=${selectedType}` : ''}`}
                className="bg-[#C8102E] hover:bg-[#A00D24] text-white px-6 py-3 font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Search size={18} />
                Buscar Propiedades
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="text-white/60 animate-bounce-subtle" size={32} />
        </motion.div>
      </section>

      {/* Trust Metrics Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-[#9A9A9A] text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 lg:py-28 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">
                Propiedades Destacadas
              </h2>
              <div className="w-10 h-0.5 bg-[#D4AF37]" />
              <p className="text-[#9A9A9A] mt-4">
                Las mejores oportunidades seleccionadas por nuestros ejecutivos
              </p>
            </div>
            <div className="hidden sm:flex gap-2">
              <button
                onClick={() => scrollCarousel('left')}
                className="w-10 h-10 rounded-full bg-[#1A1A1A] hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="w-10 h-10 rounded-full bg-[#1A1A1A] hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {properties.slice(0, 8).map((property, index) => (
              <div
                key={property.id}
                className="flex-shrink-0 w-[320px] sm:w-[360px] snap-start"
              >
                <PropertyCard property={property} index={index} />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/propiedades"
              className="inline-flex items-center gap-2 text-[#C8102E] hover:text-[#A00D24] font-medium transition-colors"
            >
              Ver todas las propiedades
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bolivia Map Section */}
      <BoliviaMap />

      {/* Property Categories Grid */}
      <section className="py-20 lg:py-28 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">
              Explora por Tipo
            </h2>
            <div className="w-10 h-0.5 bg-[#D4AF37] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {propertyTypes.map((type, index) => (
              <motion.div
                key={type.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/propiedades?type=${encodeURIComponent(type.name)}`}
                  className="group relative aspect-[4/3] overflow-hidden flex flex-col items-center justify-center text-center p-6 bg-[#1A1A1A] hover:bg-[#C8102E] transition-all duration-300"
                >
                  <div className="text-white/80 group-hover:text-white mb-3 transition-colors">
                    {typeIcons[type.name]}
                  </div>
                  <h3 className="font-semibold text-white text-lg">{type.name}</h3>
                  <p className="font-serif text-3xl text-white/90 mt-1">{type.count}</p>
                  <span className="text-white/60 text-sm">propiedades</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">
              ¿Cómo funciona?
            </h2>
            <div className="w-10 h-0.5 bg-[#D4AF37] mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-16 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-[#E5E5E5]" />

            {[
              {
                icon: <Search size={32} />,
                title: 'Explora',
                description: 'Navega nuestro catálogo con filtros inteligentes por ubicación, tipo y presupuesto'
              },
              {
                icon: <Phone size={32} />,
                title: 'Consulta',
                description: 'Contacta directamente al ejecutivo BMG de tu departamento vía WhatsApp o formulario'
              },
              {
                icon: <Home size={32} />,
                title: 'Adquiere',
                description: 'Accede a financiamiento preferencial y concreta la compra de tu propiedad'
              }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                <div className="w-16 h-16 bg-[#FAFAFA] rounded-full flex items-center justify-center mx-auto mb-6 text-[#C8102E] relative z-10">
                  {step.icon}
                </div>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-6xl font-serif text-[#F5F5F5] -z-10">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-xl text-[#1A1A1A] mb-3">{step.title}</h3>
                <p className="text-[#9A9A9A] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Agents Section */}
      <section id="ejecutivos" className="py-20 lg:py-28 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">
              Nuestros Ejecutivos Regionales
            </h2>
            <div className="w-10 h-0.5 bg-[#D4AF37]" />
          </motion.div>

          <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4" style={{ scrollbarWidth: 'none' }}>
            {executives.map((exec, index) => (
              <motion.div
                key={exec.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-[260px] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
              >
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <Image
                    src={exec.image}
                    alt={exec.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="font-semibold text-[#1A1A1A] text-center">{exec.name}</h3>
                <p className="text-[#C8102E] text-sm text-center">{exec.department}</p>
                <p className="text-[#9A9A9A] text-xs text-center mb-4">Ejecutivo Comercial BMG</p>
                <p className="text-[#9A9A9A] text-xs text-center mb-4">
                  {exec.properties} propiedades
                </p>
                <a
                  href={`https://wa.me/591${exec.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-2.5 text-sm font-medium transition-colors"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="contacto" className="py-16 lg:py-20 bg-[#C8102E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl lg:text-4xl text-white mb-4">
              ¿Buscas algo específico?
            </h2>
            <p className="text-white/80 mb-8">
              Regístrate y recibe alertas cuando aparezcan propiedades que coincidan con tus criterios
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 bg-white/10 border border-white/30 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:border-white"
              />
              <div className="relative flex-1 sm:max-w-[200px]">
                <select
                  className="w-full bg-white/10 border border-white/30 text-white px-4 py-3 appearance-none cursor-pointer focus:outline-none focus:border-white"
                >
                  <option value="" className="text-[#1A1A1A]">Departamento</option>
                  {departments.map(d => (
                    <option key={d.name} value={d.name} className="text-[#1A1A1A]">{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" size={18} />
              </div>
              <button
                type="submit"
                className="bg-[#1A1A1A] hover:bg-black text-white px-6 py-3 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Mail size={18} />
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
