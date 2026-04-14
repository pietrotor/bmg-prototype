'use client'

import { useState, useMemo } from 'react'
import { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  MapPin, Maximize, BedDouble, Bath, Car, Clock, Share2, Heart,
  ChevronRight, Phone, MessageCircle, Check, Building2, Calendar,
  Home, Calculator, MapPinned, X, ChevronLeft, ChevronRight as ChevronRightIcon
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PropertyCard } from '@/components/property-card'
import { properties, executives } from '@/lib/data'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PropertyDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const [showGallery, setShowGallery] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  // Financing calculator state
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
          <h1 className="font-serif text-3xl text-[#1A1A1A] mb-4">Propiedad no encontrada</h1>
          <Link href="/propiedades" className="text-[#C8102E] hover:underline">
            Volver a propiedades
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const executive = executives.find(e => e.department === property.department) || executives[0]

  // Sample gallery images
  const galleryImages = [
    property.image,
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  ]

  // Similar properties
  const similarProperties = useMemo(() => {
    return properties
      .filter(p => p.id !== property.id && (p.department === property.department || p.type === property.type))
      .slice(0, 3)
  }, [property])

  // Calculate monthly payment
  const calculateMonthlyPayment = () => {
    const principal = property.price * (1 - downPayment / 100)
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                   (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
    return Math.round(payment)
  }

  const nearbyPlaces = [
    { name: 'Supermercado Hipermaxi', distance: '500m' },
    { name: 'Colegio Franco Boliviano', distance: '1.2km' },
    { name: 'Hospital Japonés', distance: '2.1km' },
    { name: 'Centro Comercial Las Brisas', distance: '800m' },
  ]

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />
      
      {/* Spacer for fixed nav */}
      <div className="h-16 lg:h-20" />

      {/* Gallery Section */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
            {/* Main Image */}
            <div className="lg:col-span-2 relative aspect-[16/10] cursor-pointer" onClick={() => setShowGallery(true)}>
              <Image
                src={galleryImages[0]}
                alt={property.title}
                fill
                className="object-cover"
                priority
              />
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-[#1A1A1A]/90 text-white px-3 py-1.5 text-sm font-medium backdrop-blur-sm">
                  {property.type.toUpperCase()}
                </span>
              </div>
              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-[#22C55E] text-white px-3 py-1.5 text-sm font-semibold">
                  DISPONIBLE
                </span>
              </div>
            </div>

            {/* Side Images */}
            <div className="hidden lg:grid grid-rows-2 gap-1">
              <div className="relative cursor-pointer" onClick={() => { setCurrentImageIndex(1); setShowGallery(true) }}>
                <Image
                  src={galleryImages[1]}
                  alt={`${property.title} - Interior`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative cursor-pointer" onClick={() => { setCurrentImageIndex(2); setShowGallery(true) }}>
                <Image
                  src={galleryImages[2]}
                  alt={`${property.title} - Vista`}
                  fill
                  className="object-cover"
                />
                {/* View All Photos Button */}
                <button
                  onClick={(e) => { e.stopPropagation(); setShowGallery(true) }}
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-[#1A1A1A] px-4 py-2 text-sm font-medium hover:bg-white transition-colors"
                >
                  Ver todas las fotos ({galleryImages.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#9A9A9A] mb-6">
          <Link href="/" className="hover:text-[#C8102E] transition-colors">Inicio</Link>
          <ChevronRight size={14} />
          <Link href="/propiedades" className="hover:text-[#C8102E] transition-colors">Propiedades</Link>
          <ChevronRight size={14} />
          <Link href={`/propiedades?department=${property.department}`} className="hover:text-[#C8102E] transition-colors">
            {property.department}
          </Link>
          <ChevronRight size={14} />
          <span className="text-[#1A1A1A] truncate">{property.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="font-serif text-2xl lg:text-3xl text-[#1A1A1A] mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-1.5 text-[#9A9A9A]">
                    <MapPin size={16} />
                    <span>{property.location}, {property.department}, Bolivia</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-3xl lg:text-4xl text-[#C8102E] font-semibold">
                    ${property.price.toLocaleString()}
                  </p>
                  <p className="text-[#9A9A9A] text-sm">T.C. Paralelo</p>
                </div>
              </div>

              {/* Specs */}
              <div className="flex flex-wrap items-center gap-4 py-4 border-y border-[#E5E5E5]">
                <span className="flex items-center gap-2 text-[#4A4A4A]">
                  <Maximize size={18} className="text-[#9A9A9A]" />
                  <span className="font-medium">{property.area} m²</span>
                </span>
                {property.bedrooms && (
                  <span className="flex items-center gap-2 text-[#4A4A4A]">
                    <BedDouble size={18} className="text-[#9A9A9A]" />
                    <span className="font-medium">{property.bedrooms} Dormitorios</span>
                  </span>
                )}
                {property.bathrooms && (
                  <span className="flex items-center gap-2 text-[#4A4A4A]">
                    <Bath size={18} className="text-[#9A9A9A]" />
                    <span className="font-medium">{property.bathrooms} Baños</span>
                  </span>
                )}
                {property.parking && (
                  <span className="flex items-center gap-2 text-[#4A4A4A]">
                    <Car size={18} className="text-[#9A9A9A]" />
                    <span className="font-medium">{property.parking} Parqueo</span>
                  </span>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <span className="flex items-center gap-1.5 text-[#9A9A9A] text-sm">
                  <Clock size={14} />
                  Publicado hace {property.postedAgo}
                </span>
                <span className="bg-[#FAFAFA] text-[#4A4A4A] px-3 py-1 text-sm">
                  Banco: {property.bank}
                </span>
              </div>

              {/* Mobile Actions */}
              <div className="flex gap-3 mt-6 lg:hidden">
                <a
                  href={`https://wa.me/591${executive.phone}?text=Hola, me interesa la propiedad: ${property.title}`}
                  className="flex-1 bg-[#C8102E] hover:bg-[#A00D24] text-white py-3 font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={18} />
                  Contactar
                </a>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 border transition-colors ${isFavorite ? 'border-[#C8102E] text-[#C8102E]' : 'border-[#E5E5E5] text-[#9A9A9A]'}`}
                  aria-label="Agregar a favoritos"
                >
                  <Heart size={20} fill={isFavorite ? '#C8102E' : 'none'} />
                </button>
                <button
                  className="p-3 border border-[#E5E5E5] text-[#9A9A9A] hover:text-[#1A1A1A] transition-colors"
                  aria-label="Compartir"
                >
                  <Share2 size={20} />
                </button>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-6 border border-[#E5E5E5]"
            >
              <h2 className="font-serif text-xl text-[#1A1A1A] mb-4">Descripción</h2>
              <p className="text-[#4A4A4A] leading-relaxed">
                {property.description}
              </p>
            </motion.div>

            {/* Characteristics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-6 border border-[#E5E5E5]"
            >
              <h2 className="font-serif text-xl text-[#1A1A1A] mb-4">Características</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                    <Maximize size={14} />
                    Superficie
                  </div>
                  <p className="font-medium text-[#1A1A1A]">{property.area} m²</p>
                </div>
                {property.bedrooms && (
                  <div className="p-4 bg-[#FAFAFA]">
                    <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                      <BedDouble size={14} />
                      Dormitorios
                    </div>
                    <p className="font-medium text-[#1A1A1A]">{property.bedrooms}</p>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="p-4 bg-[#FAFAFA]">
                    <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                      <Bath size={14} />
                      Baños
                    </div>
                    <p className="font-medium text-[#1A1A1A]">{property.bathrooms}</p>
                  </div>
                )}
                {property.parking && (
                  <div className="p-4 bg-[#FAFAFA]">
                    <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                      <Car size={14} />
                      Parqueos
                    </div>
                    <p className="font-medium text-[#1A1A1A]">{property.parking}</p>
                  </div>
                )}
                <div className="p-4 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                    <Calendar size={14} />
                    Antigüedad
                  </div>
                  <p className="font-medium text-[#1A1A1A]">A estrenar</p>
                </div>
                <div className="p-4 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                    <Check size={14} />
                    Estado
                  </div>
                  <p className="font-medium text-[#22C55E]">Disponible</p>
                </div>
                <div className="p-4 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                    <Building2 size={14} />
                    Tipo
                  </div>
                  <p className="font-medium text-[#1A1A1A]">{property.type}</p>
                </div>
                <div className="p-4 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 text-[#9A9A9A] text-sm mb-1">
                    <Home size={14} />
                    Pisos
                  </div>
                  <p className="font-medium text-[#1A1A1A]">N/A</p>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            {property.services && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white p-6 border border-[#E5E5E5]"
              >
                <h2 className="font-serif text-xl text-[#1A1A1A] mb-4">Servicios disponibles</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.services.map((service) => (
                    <div key={service} className="flex items-center gap-2">
                      <Check size={16} className="text-[#22C55E]" />
                      <span className="text-[#4A4A4A] text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white p-6 border border-[#E5E5E5]"
            >
              <h2 className="font-serif text-xl text-[#1A1A1A] mb-4">Ubicación</h2>
              
              {/* Map Placeholder */}
              <div className="relative aspect-[16/9] bg-[#E5E5E5] mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPinned size={48} className="text-[#C8102E]/50 mx-auto mb-2" />
                    <p className="text-[#9A9A9A] text-sm">
                      {property.location}, {property.department}
                    </p>
                  </div>
                </div>
                {/* Pin Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <div className="w-8 h-8 bg-[#C8102E] rounded-full flex items-center justify-center shadow-lg">
                    <MapPin size={16} className="text-white" />
                  </div>
                  <div className="w-2 h-2 bg-[#C8102E] mx-auto -mt-1 rotate-45" />
                </div>
              </div>

              {/* Nearby Places */}
              <h3 className="font-medium text-[#1A1A1A] mb-3">Puntos de interés cercanos</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {nearbyPlaces.map((place) => (
                  <div key={place.name} className="flex items-center justify-between p-3 bg-[#FAFAFA]">
                    <span className="text-[#4A4A4A] text-sm">{place.name}</span>
                    <span className="text-[#9A9A9A] text-sm">{place.distance}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Financing Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white p-6 border border-[#E5E5E5]"
            >
              <div className="flex items-center gap-2 mb-6">
                <Calculator size={24} className="text-[#C8102E]" />
                <h2 className="font-serif text-xl text-[#1A1A1A]">Calculadora de Financiamiento</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-[#9A9A9A] mb-2">
                    Precio de la propiedad
                  </label>
                  <div className="font-mono text-2xl text-[#1A1A1A]">
                    ${property.price.toLocaleString()}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#9A9A9A] mb-2">
                    Enganche: {downPayment}%
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    value={downPayment}
                    onChange={(e) => setDownPayment(parseInt(e.target.value))}
                    className="w-full accent-[#C8102E]"
                  />
                  <div className="flex justify-between text-xs text-[#9A9A9A] mt-1">
                    <span>10%</span>
                    <span>50%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#9A9A9A] mb-2">
                    Plazo: {loanTerm} años
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(parseInt(e.target.value))}
                    className="w-full accent-[#C8102E]"
                  />
                  <div className="flex justify-between text-xs text-[#9A9A9A] mt-1">
                    <span>5 años</span>
                    <span>30 años</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#9A9A9A] mb-2">
                    Tasa de interés anual
                  </label>
                  <div className="font-mono text-2xl text-[#1A1A1A]">{interestRate}%</div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E5E5E5]">
                <div className="flex items-baseline justify-between">
                  <span className="text-[#9A9A9A]">Cuota mensual estimada:</span>
                  <span className="font-mono text-3xl text-[#C8102E] font-semibold">
                    ${calculateMonthlyPayment().toLocaleString()}/mes
                  </span>
                </div>
                <p className="text-xs text-[#9A9A9A] mt-2">
                  * Esta es una estimación. Los términos reales pueden variar según la institución financiera.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Desktop Actions */}
              <div className="hidden lg:flex gap-3 mb-6">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex-1 py-3 border font-medium flex items-center justify-center gap-2 transition-colors ${
                    isFavorite 
                      ? 'border-[#C8102E] text-[#C8102E] bg-[#C8102E]/5' 
                      : 'border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]'
                  }`}
                >
                  <Heart size={18} fill={isFavorite ? '#C8102E' : 'none'} />
                  {isFavorite ? 'Guardado' : 'Guardar'}
                </button>
                <button
                  className="flex-1 py-3 border border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E] font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 size={18} />
                  Compartir
                </button>
              </div>

              {/* Executive Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 border border-[#E5E5E5]"
              >
                <h3 className="font-semibold text-[#1A1A1A] mb-4">Ejecutivo de contacto</h3>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16">
                    <Image
                      src={executive.image}
                      alt={executive.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">{executive.name}</p>
                    <p className="text-[#C8102E] text-sm">{executive.department}</p>
                    <p className="text-[#9A9A9A] text-xs">Ejecutivo Comercial BMG</p>
                  </div>
                </div>

                <div className="flex gap-3 mb-6">
                  <a
                    href={`tel:+591${executive.phone}`}
                    className="flex-1 py-2.5 border border-[#E5E5E5] text-[#4A4A4A] font-medium flex items-center justify-center gap-2 hover:border-[#C8102E] transition-colors"
                  >
                    <Phone size={16} />
                    Llamar
                  </a>
                  <a
                    href={`https://wa.me/591${executive.phone}?text=Hola, me interesa la propiedad: ${property.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#20BD5A] text-white py-2.5 font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                </div>

                {/* Contact Form */}
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full border border-[#E5E5E5] px-4 py-3 text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                  <input
                    type="email"
                    placeholder="Tu correo electrónico"
                    className="w-full border border-[#E5E5E5] px-4 py-3 text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                  <input
                    type="tel"
                    placeholder="Tu teléfono"
                    className="w-full border border-[#E5E5E5] px-4 py-3 text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                  <textarea
                    placeholder="Mensaje"
                    rows={3}
                    defaultValue={`Hola, me interesa la propiedad "${property.title}" por $${property.price.toLocaleString()}. Me gustaría recibir más información.`}
                    className="w-full border border-[#E5E5E5] px-4 py-3 text-sm focus:outline-none focus:border-[#C8102E] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#C8102E] hover:bg-[#A00D24] text-white py-3 font-medium transition-colors"
                  >
                    Enviar consulta
                  </button>
                </form>
              </motion.div>

              {/* Similar Properties */}
              {similarProperties.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white p-6 border border-[#E5E5E5]"
                >
                  <h3 className="font-semibold text-[#1A1A1A] mb-4">Propiedades similares</h3>
                  <div className="space-y-4">
                    {similarProperties.map((prop) => (
                      <Link
                        key={prop.id}
                        href={`/propiedades/${prop.id}`}
                        className="flex gap-3 group"
                      >
                        <div className="relative w-20 h-16 flex-shrink-0">
                          <Image
                            src={prop.image}
                            alt={prop.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-[#1A1A1A] truncate group-hover:text-[#C8102E] transition-colors">
                            {prop.title}
                          </p>
                          <p className="font-mono text-[#C8102E] text-sm">
                            ${prop.price.toLocaleString()}
                          </p>
                          <p className="text-xs text-[#9A9A9A] flex items-center gap-1">
                            <MapPin size={10} />
                            {prop.department}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/propiedades?department=${property.department}`}
                    className="block text-center text-[#C8102E] text-sm font-medium mt-4 hover:underline"
                  >
                    Ver más similares
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Gallery Modal */}
      {showGallery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
          <button
            onClick={() => setShowGallery(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10"
            aria-label="Cerrar galería"
          >
            <X size={32} />
          </button>
          
          {/* Navigation */}
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
            className="absolute left-4 text-white/80 hover:text-white p-2 z-10"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={48} />
          </button>
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
            className="absolute right-4 text-white/80 hover:text-white p-2 z-10"
            aria-label="Imagen siguiente"
          >
            <ChevronRightIcon size={48} />
          </button>

          {/* Image */}
          <div className="relative w-full h-full max-w-6xl max-h-[80vh] mx-4">
            <Image
              src={galleryImages[currentImageIndex]}
              alt={`${property.title} - Imagen ${currentImageIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80">
            {currentImageIndex + 1} / {galleryImages.length}
          </div>

          {/* Thumbnails */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-16 h-12 relative overflow-hidden transition-opacity ${
                  idx === currentImageIndex ? 'opacity-100 ring-2 ring-white' : 'opacity-50 hover:opacity-75'
                }`}
              >
                <Image
                  src={img}
                  alt={`Miniatura ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <Footer />
    </main>
  )
}
