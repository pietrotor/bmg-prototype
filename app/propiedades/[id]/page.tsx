'use client'

import { useState, useMemo } from 'react'
import { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, Maximize, BedDouble, Bath, Car, Clock, Share2, Heart,
  ChevronRight, Phone, Check, Building2, Calendar,
  Home, Calculator, MapPinned, X, ChevronLeft, ChevronRight as ChevronRightIcon,
  Camera, ArrowUpRight, Landmark, Send, ShieldCheck
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { properties, executives } from '@/lib/data'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PropertyDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const [showGallery, setShowGallery] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [downPayment, setDownPayment] = useState(20)
  const [loanTerm, setLoanTerm] = useState(20)
  const interestRate = 6.5

  const property = properties.find(p => p.id === id)

  if (!property) {
    return (
      <main className="min-h-screen bg-[#FAFAFA]">
        <Navigation />
        <div className="h-16 lg:h-20" />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-[#C8102E]/[0.06] rounded-2xl flex items-center justify-center mx-auto mb-5 rotate-3">
            <Home size={36} className="text-[#C8102E]/40 -rotate-3" />
          </div>
          <h1 className="font-serif text-3xl text-[#1A1A1A] mb-3">Propiedad no encontrada</h1>
          <p className="text-[#9A9A9A] mb-6">La propiedad que buscas no existe o fue removida.</p>
          <Link href="/propiedades" className="inline-flex items-center gap-2 bg-[#C8102E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#A00D24] transition-colors">
            Ver propiedades
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const executive = executives.find(e => e.department === property.department) || executives[0]

  const galleryImages = [
    property.image,
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  ]

  const similarProperties = properties
    .filter(p => p.id !== property.id && (p.department === property.department || p.type === property.type))
    .slice(0, 3)

  const calculateMonthlyPayment = () => {
    const principal = property.price * (1 - downPayment / 100)
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
                   (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
    return Math.round(payment)
  }

  const loanAmount = property.price * (1 - downPayment / 100)

  const nearbyPlaces = [
    { name: 'Supermercado Hipermaxi', distance: '500m' },
    { name: 'Colegio Franco Boliviano', distance: '1.2km' },
    { name: 'Hospital Japonés', distance: '2.1km' },
    { name: 'Centro Comercial Las Brisas', distance: '800m' },
  ]

  const specs = [
    { icon: Maximize, label: 'Superficie', value: `${property.area} m²`, always: true },
    { icon: BedDouble, label: 'Dormitorios', value: `${property.bedrooms}`, always: !!property.bedrooms },
    { icon: Bath, label: 'Baños', value: `${property.bathrooms}`, always: !!property.bathrooms },
    { icon: Car, label: 'Parqueos', value: `${property.parking}`, always: !!property.parking },
    { icon: Calendar, label: 'Antigüedad', value: 'A estrenar', always: true },
    { icon: ShieldCheck, label: 'Estado', value: 'Disponible', always: true },
    { icon: Building2, label: 'Tipo', value: property.type, always: true },
    { icon: Landmark, label: 'Banco', value: property.bank, always: true },
  ].filter(s => s.always)

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />
      <div className="h-16 lg:h-20" />

      {/* ── Gallery ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 h-auto lg:h-[420px]">
          {/* Main Image */}
          <div
            className="lg:col-span-3 relative aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => { setCurrentImageIndex(0); setShowGallery(true) }}
          >
            <Image
              src={galleryImages[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              priority
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

            <div className="absolute top-3 left-3 flex gap-2">
              <span className="bg-[#1A1A1A]/80 text-white px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm rounded-lg uppercase tracking-wide">
                {property.type}
              </span>
              <span className="bg-[#22C55E] text-white px-2.5 py-1 text-[11px] font-semibold rounded-lg">
                Disponible
              </span>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); setShowGallery(true) }}
              className="absolute bottom-3 right-3 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-[#1A1A1A] px-3.5 py-2 text-sm font-medium rounded-lg hover:bg-white transition-colors shadow-sm"
            >
              <Camera size={15} />
              {galleryImages.length} fotos
            </button>
          </div>

          {/* Side Images */}
          <div className="hidden lg:grid grid-rows-2 gap-2">
            {[1, 2].map(idx => (
              <div
                key={idx}
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => { setCurrentImageIndex(idx); setShowGallery(true) }}
              >
                <Image
                  src={galleryImages[idx]}
                  alt={`${property.title} - ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Content ─────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[13px] text-[#9A9A9A] mb-6">
          <Link href="/" className="hover:text-[#C8102E] transition-colors">Inicio</Link>
          <ChevronRight size={12} />
          <Link href="/propiedades" className="hover:text-[#C8102E] transition-colors">Propiedades</Link>
          <ChevronRight size={12} />
          <Link href={`/propiedades?department=${property.department}`} className="hover:text-[#C8102E] transition-colors">
            {property.department}
          </Link>
          <ChevronRight size={12} />
          <span className="text-[#4A4A4A] truncate font-medium">{property.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* ── Left Column ────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Property Header */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                <div>
                  <h1 className="font-serif text-2xl lg:text-[32px] text-[#1A1A1A] leading-tight mb-2">
                    {property.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-[#9A9A9A] text-sm">
                    <MapPin size={14} />
                    {property.location}, {property.department}, Bolivia
                  </p>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                  <p className="font-mono text-3xl lg:text-[36px] text-[#C8102E] font-bold tracking-tight">
                    ${property.price.toLocaleString('en-US')}
                  </p>
                  <span className="text-[11px] text-[#9A9A9A] uppercase tracking-wide">T.C. Paralelo</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2 mb-5">
                <a
                  href={`https://wa.me/591${executive.phone}?text=Hola, me interesa la propiedad: ${property.title}`}
                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp
                </a>
                <a
                  href={`tel:+591${executive.phone}`}
                  className="flex items-center gap-2 bg-[#C8102E] hover:bg-[#A00D24] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  <Phone size={16} />
                  Llamar
                </a>
                <div className="flex-1" />
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all ${
                    isFavorite ? 'border-[#C8102E] bg-[#C8102E]/5 text-[#C8102E]' : 'border-[#E5E5E5] text-[#9A9A9A] hover:border-[#C8102E] hover:text-[#C8102E]'
                  }`}
                >
                  <Heart size={18} fill={isFavorite ? '#C8102E' : 'none'} />
                </button>
                <button className="w-10 h-10 rounded-lg border border-[#E5E5E5] text-[#9A9A9A] hover:border-[#4A4A4A] hover:text-[#4A4A4A] flex items-center justify-center transition-colors">
                  <Share2 size={18} />
                </button>
              </div>

              {/* Tags Row */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="flex items-center gap-1.5 bg-[#1A1A1A] text-white px-3 py-1.5 rounded-lg text-xs font-semibold">
                  <Landmark size={12} />
                  {property.bank}
                </span>
                {property.badge && (
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${
                    property.badge === 'NUEVO' ? 'bg-[#22C55E]' :
                    property.badge === 'PRECIO REDUCIDO' ? 'bg-[#F59E0B]' : 'bg-[#D4AF37]'
                  }`}>
                    {property.badge}
                  </span>
                )}
                <span className="flex items-center gap-1.5 text-[#9A9A9A] text-xs">
                  <Clock size={12} />
                  Publicado hace {property.postedAgo}
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-white rounded-xl border border-[#F0F0F0] p-3.5 hover:border-[#E5E5E5] transition-colors">
                    <div className="flex items-center gap-1.5 text-[#9A9A9A] text-[11px] uppercase tracking-wider mb-1">
                      <Icon size={12} />
                      {label}
                    </div>
                    <p className={`font-semibold text-[15px] ${
                      label === 'Estado' ? 'text-[#22C55E]' : 'text-[#1A1A1A]'
                    }`}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Description */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="bg-white rounded-xl border border-[#F0F0F0] p-6"
            >
              <SectionTitle>Descripción</SectionTitle>
              <p className="text-[#4A4A4A] leading-[1.8] text-[15px]">
                {property.description}
              </p>
              {property.features && property.features.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#F5F5F5]">
                  {property.features.map(f => (
                    <span key={f} className="bg-[#FAFAFA] text-[#4A4A4A] px-3 py-1.5 rounded-lg text-xs font-medium border border-[#F0F0F0]">
                      {f}
                    </span>
                  ))}
                </div>
              )}
            </motion.section>

            {/* Services */}
            {property.services && (
              <motion.section
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white rounded-xl border border-[#F0F0F0] p-6"
              >
                <SectionTitle>Servicios disponibles</SectionTitle>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.services.map(service => (
                    <div key={service} className="flex items-center gap-2.5 px-3 py-2.5 bg-[#FAFAFA] rounded-lg">
                      <Check size={13} className="text-[#22C55E] flex-shrink-0" strokeWidth={2.5} />
                      <span className="text-[#4A4A4A] text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Location */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="bg-white rounded-xl border border-[#F0F0F0] p-6"
            >
              <SectionTitle>Ubicación</SectionTitle>

              <div className="relative aspect-[16/9] bg-gradient-to-br from-[#F5F5F5] to-[#EAEAEA] rounded-xl overflow-hidden mb-5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPinned size={40} className="text-[#C8102E]/30 mx-auto mb-2" />
                    <p className="text-[#9A9A9A] text-sm">{property.location}, {property.department}</p>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <div className="w-10 h-10 bg-[#C8102E] rounded-full flex items-center justify-center shadow-lg shadow-[#C8102E]/30 ring-4 ring-white">
                    <MapPin size={18} className="text-white" />
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-sm text-[#1A1A1A] mb-3">Puntos de interés cercanos</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {nearbyPlaces.map(place => (
                  <div key={place.name} className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-lg">
                    <span className="text-sm text-[#4A4A4A]">{place.name}</span>
                    <span className="text-xs font-mono text-[#9A9A9A] flex-shrink-0 ml-3">{place.distance}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Financing Calculator */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white rounded-xl border border-[#F0F0F0] p-6"
            >
              <SectionTitle>Calculadora de Financiamiento</SectionTitle>
              <div>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#9A9A9A] mb-1.5">Precio de propiedad</label>
                    <p className="font-mono text-2xl font-bold text-[#1A1A1A]">${property.price.toLocaleString('en-US')}</p>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#9A9A9A] mb-1.5">Tasa anual</label>
                    <p className="font-mono text-2xl font-bold text-[#1A1A1A]">{interestRate}%</p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Down payment slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm text-[#4A4A4A]">Enganche</label>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono text-sm font-bold text-[#1A1A1A]">{downPayment}%</span>
                        <span className="text-xs text-[#9A9A9A]">
                          (${(property.price * downPayment / 100).toLocaleString('en-US')})
                        </span>
                      </div>
                    </div>
                    <input
                      type="range" min="10" max="50" value={downPayment}
                      onChange={(e) => setDownPayment(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer accent-[#C8102E] [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C8102E] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:shadow-md"
                    />
                    <div className="flex justify-between text-[10px] text-[#BEBEBE] mt-1">
                      <span>10%</span>
                      <span>50%</span>
                    </div>
                  </div>

                  {/* Loan term slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm text-[#4A4A4A]">Plazo</label>
                      <span className="font-mono text-sm font-bold text-[#1A1A1A]">{loanTerm} años</span>
                    </div>
                    <input
                      type="range" min="5" max="30" value={loanTerm}
                      onChange={(e) => setLoanTerm(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer accent-[#C8102E] [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C8102E] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:shadow-md"
                    />
                    <div className="flex justify-between text-[10px] text-[#BEBEBE] mt-1">
                      <span>5 años</span>
                      <span>30 años</span>
                    </div>
                  </div>
                </div>

                {/* Result */}
                <div className="mt-6 bg-[#FAFAFA] rounded-xl p-5 border border-[#F0F0F0]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#9A9A9A] mb-0.5">Cuota mensual estimada</p>
                      <p className="font-mono text-3xl font-bold text-[#C8102E]">
                        ${calculateMonthlyPayment().toLocaleString('en-US')}
                        <span className="text-sm font-normal text-[#9A9A9A]">/mes</span>
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-[#9A9A9A] mb-0.5">Monto a financiar</p>
                      <p className="font-mono text-lg font-semibold text-[#1A1A1A]">${loanAmount.toLocaleString('en-US')}</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#BEBEBE] mt-3">
                    * Estimación referencial. Los términos reales dependen de la institución financiera y el perfil crediticio.
                  </p>
                </div>
              </div>
            </motion.section>
          </div>

          {/* ── Right Column — Sidebar ──────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-5">

              {/* Executive Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white rounded-xl border border-[#F0F0F0] p-5"
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#F0F0F0]">
                    <Image
                      src={executive.image}
                      alt={executive.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">{executive.name}</p>
                    <p className="text-[#C8102E] text-sm">{executive.department}</p>
                    <p className="text-[#9A9A9A] text-xs">Ejecutivo Comercial BMG</p>
                  </div>
                </div>

                <div className="flex gap-2 mb-5">
                    <a
                      href={`https://wa.me/591${executive.phone}?text=Hola, me interesa la propiedad: ${property.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#25D366] hover:bg-[#20BD5A] text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 text-sm transition-colors"
                    >
                      <WhatsAppIcon size={16} />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:+591${executive.phone}`}
                      className="flex-1 py-2.5 rounded-lg border border-[#E5E5E5] text-[#4A4A4A] font-medium flex items-center justify-center gap-2 text-sm hover:border-[#C8102E] hover:text-[#C8102E] transition-colors"
                    >
                      <Phone size={16} />
                      Llamar
                    </a>
                  </div>

                  <div className="relative mb-4">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#F0F0F0]" /></div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-[11px] text-[#BEBEBE] uppercase tracking-wider">o envía un mensaje</span>
                    </div>
                  </div>

                  <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-lg px-3.5 py-2.5 text-sm text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow"
                    />
                    <input
                      type="email"
                      placeholder="Correo electrónico"
                      className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-lg px-3.5 py-2.5 text-sm text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow"
                    />
                    <input
                      type="tel"
                      placeholder="Teléfono"
                      className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-lg px-3.5 py-2.5 text-sm text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow"
                    />
                    <textarea
                      rows={3}
                      placeholder="Mensaje"
                      defaultValue={`Hola, me interesa la propiedad "${property.title}" por $${property.price.toLocaleString('en-US')}. Me gustaría más información.`}
                      className="w-full bg-[#FAFAFA] border border-[#F0F0F0] rounded-lg px-3.5 py-2.5 text-sm text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#C8102E] hover:bg-[#A00D24] text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 text-sm transition-colors"
                    >
                      <Send size={15} />
                      Enviar consulta
                    </button>
                  </form>
              </motion.div>

              {/* Similar Properties */}
              {similarProperties.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="bg-white rounded-xl border border-[#F0F0F0] p-5"
                >
                  <h3 className="font-semibold text-sm text-[#1A1A1A] mb-4">Propiedades similares</h3>
                  <div className="space-y-3">
                    {similarProperties.map(prop => (
                      <Link
                        key={prop.id}
                        href={`/propiedades/${prop.id}`}
                        className="flex gap-3 group p-2 -mx-2 rounded-lg hover:bg-[#FAFAFA] transition-colors"
                      >
                        <div className="relative w-[72px] h-[56px] flex-shrink-0 rounded-lg overflow-hidden">
                          <Image src={prop.image} alt={prop.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1A1A1A] truncate group-hover:text-[#C8102E] transition-colors">
                            {prop.title}
                          </p>
                          <p className="font-mono text-sm font-semibold text-[#C8102E]">
                            ${prop.price.toLocaleString('en-US')}
                          </p>
                          <p className="text-[11px] text-[#9A9A9A] flex items-center gap-1">
                            <MapPin size={9} />
                            {prop.department}
                            {prop.area && <> · {prop.area} m²</>}
                          </p>
                        </div>
                        <ArrowUpRight size={14} className="text-[#BEBEBE] group-hover:text-[#C8102E] flex-shrink-0 mt-1 transition-colors" />
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/propiedades?department=${property.department}`}
                    className="flex items-center justify-center gap-1.5 text-[#C8102E] text-sm font-medium mt-4 pt-3 border-t border-[#F5F5F5] hover:gap-2.5 transition-all"
                  >
                    Ver más en {property.department}
                    <ArrowUpRight size={14} />
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Gallery Modal ───────────────────────────── */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-white/70 text-sm">
                {currentImageIndex + 1} / {galleryImages.length}
              </p>
              <button
                onClick={() => setShowGallery(false)}
                className="text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image Area */}
            <div className="flex-1 relative flex items-center justify-center px-4 sm:px-16">
              <button
                onClick={() => setCurrentImageIndex(prev => prev === 0 ? galleryImages.length - 1 : prev - 1)}
                className="absolute left-2 sm:left-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="relative w-full h-full max-w-5xl max-h-[70vh]">
                <Image
                  src={galleryImages[currentImageIndex]}
                  alt={`${property.title} - ${currentImageIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </div>

              <button
                onClick={() => setCurrentImageIndex(prev => prev === galleryImages.length - 1 ? 0 : prev + 1)}
                className="absolute right-2 sm:right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
              >
                <ChevronRightIcon size={24} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex items-center justify-center gap-2 px-4 py-4">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden transition-all duration-200 ${
                    idx === currentImageIndex ? 'ring-2 ring-white opacity-100 scale-105' : 'opacity-40 hover:opacity-70'
                  }`}
                >
                  <Image src={img} alt={`Miniatura ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-xl text-[#1A1A1A]">{children}</h2>
      <div className="w-8 h-0.5 bg-[#D4AF37] mt-1.5" />
    </div>
  )
}
