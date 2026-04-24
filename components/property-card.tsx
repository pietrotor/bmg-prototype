'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Maximize, BedDouble, Bath, Car, Clock, ArrowUpRight } from 'lucide-react'
import type { Property } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  index?: number
  compact?: boolean
}

const badgeColors: Record<string, string> = {
  'NUEVO': 'bg-[#22C55E]',
  'PRECIO REDUCIDO': 'bg-[#F59E0B]',
  'OPORTUNIDAD': 'bg-[#D4AF37]',
}

export function PropertyCard({ property, index = 0, compact = false }: PropertyCardProps) {
  if (compact) {
    return <PropertyCardList property={property} index={index} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      viewport={{ once: true }}
      className="group bg-white rounded-b-lg shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden"
    >
      <Link href={`/propiedades/${property.id}`}>
        <div className="relative overflow-hidden aspect-[16/10]">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Bank Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-[#1A1A1A]/90 text-white text-[11px] font-semibold px-2 py-0.5 rounded backdrop-blur-sm">
              {property.bank}
            </span>
          </div>

          {/* Status Badge */}
          {property.badge && (
            <div className="absolute top-3 right-3">
              <span className={`${badgeColors[property.badge]} text-white text-[11px] font-semibold px-2 py-0.5 rounded`}>
                {property.badge}
              </span>
            </div>
          )}

          {/* Price */}
          <div className="absolute bottom-3 left-3">
            <span className="bg-[#1A1A1A]/80 backdrop-blur-sm text-white font-mono text-lg font-semibold px-3 py-1.5 rounded">
              ${property.price.toLocaleString('en-US')}
            </span>
          </div>

          {/* Hover arrow */}
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
              <ArrowUpRight size={14} className="text-[#1A1A1A]" />
            </span>
          </div>
        </div>

        <div className="p-4 border-b-2 border-transparent group-hover:border-[#D4AF37] transition-colors duration-300">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-[17px] text-[#1A1A1A] leading-snug truncate group-hover:text-[#C8102E] transition-colors">
              {property.title}
            </h3>
            <span className="flex-shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#9A9A9A] bg-[#F5F5F5] px-1.5 py-0.5 rounded">
              {property.type}
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[#4A4A4A] text-[13px]">
            <span className="flex items-center gap-1">
              <Maximize size={13} className="text-[#9A9A9A]" />
              {property.area} m²
            </span>
            {property.bedrooms && (
              <span className="flex items-center gap-1">
                <BedDouble size={13} className="text-[#9A9A9A]" />
                {property.bedrooms} Dorm.
              </span>
            )}
            {property.bathrooms && (
              <span className="flex items-center gap-1">
                <Bath size={13} className="text-[#9A9A9A]" />
                {property.bathrooms}
              </span>
            )}
            {property.parking && (
              <span className="flex items-center gap-1">
                <Car size={13} className="text-[#9A9A9A]" />
                {property.parking}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between mt-2.5">
            <span className="flex items-center gap-1 text-[#9A9A9A] text-[13px]">
              <MapPin size={12} />
              {property.department}, {property.location}
            </span>
            <span className="flex items-center gap-1 text-[#BEBEBE] text-[11px]">
              <Clock size={10} />
              {property.postedAgo}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function PropertyCardList({ property, index }: { property: Property; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      viewport={{ once: true }}
      className="group bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden border border-[#F0F0F0] hover:border-[#D4AF37]"
    >
      <Link href={`/propiedades/${property.id}`} className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative sm:w-[260px] lg:w-[300px] flex-shrink-0 overflow-hidden">
          <div className="aspect-[16/10] sm:aspect-auto sm:h-full">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="300px"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 hidden sm:block" />

          {/* Bank Badge */}
          <div className="absolute top-2.5 left-2.5">
            <span className="bg-[#1A1A1A]/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded backdrop-blur-sm">
              {property.bank}
            </span>
          </div>

          {/* Status Badge */}
          {property.badge && (
            <div className="absolute top-2.5 right-2.5">
              <span className={`${badgeColors[property.badge]} text-white text-[10px] font-semibold px-2 py-0.5 rounded`}>
                {property.badge}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9A9A9A] bg-[#F5F5F5] px-1.5 py-0.5 rounded">
                    {property.type}
                  </span>
                  <span className="flex items-center gap-1 text-[#BEBEBE] text-[11px]">
                    <Clock size={10} />
                    {property.postedAgo}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-[#1A1A1A] truncate group-hover:text-[#C8102E] transition-colors">
                  {property.title}
                </h3>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="font-mono text-xl font-bold text-[#C8102E]">
                  ${property.price.toLocaleString('en-US')}
                </p>
              </div>
            </div>

            <p className="flex items-center gap-1 text-[#9A9A9A] text-sm mt-1">
              <MapPin size={13} />
              {property.department}, {property.location}
            </p>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F5F5F5]">
            <div className="flex items-center gap-4 text-[#4A4A4A] text-sm">
              <span className="flex items-center gap-1.5">
                <Maximize size={14} className="text-[#9A9A9A]" />
                <span className="font-medium">{property.area}</span> m²
              </span>
              {property.bedrooms && (
                <span className="flex items-center gap-1.5">
                  <BedDouble size={14} className="text-[#9A9A9A]" />
                  <span className="font-medium">{property.bedrooms}</span> Dorm.
                </span>
              )}
              {property.bathrooms && (
                <span className="flex items-center gap-1.5">
                  <Bath size={14} className="text-[#9A9A9A]" />
                  <span className="font-medium">{property.bathrooms}</span>
                </span>
              )}
              {property.parking && (
                <span className="flex items-center gap-1.5">
                  <Car size={14} className="text-[#9A9A9A]" />
                  <span className="font-medium">{property.parking}</span>
                </span>
              )}
            </div>

            <span className="hidden sm:flex items-center gap-1 text-xs font-medium text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity">
              Ver detalle
              <ArrowUpRight size={12} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
