'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Maximize, BedDouble, Bath, Car, Clock } from 'lucide-react'
import type { Property } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  index?: number
  compact?: boolean
}

export function PropertyCard({ property, index = 0, compact = false }: PropertyCardProps) {
  const badgeColors = {
    'NUEVO': 'bg-[#22C55E]',
    'PRECIO REDUCIDO': 'bg-[#F59E0B]',
    'OPORTUNIDAD': 'bg-[#D4AF37]',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="group bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden"
      style={{ borderRadius: '0 0 8px 8px' }}
    >
      <Link href={`/propiedades/${property.id}`}>
        {/* Image Container */}
        <div className={`relative overflow-hidden ${compact ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Bank Badge - Top Left */}
          <div className="absolute top-3 left-3">
            <span className="bg-[#1A1A1A]/90 text-white text-xs font-medium px-2.5 py-1 backdrop-blur-sm">
              {property.bank}
            </span>
          </div>
          
          {/* Status Badge - Top Right */}
          {property.badge && (
            <div className="absolute top-3 right-3">
              <span className={`${badgeColors[property.badge]} text-white text-xs font-semibold px-2.5 py-1`}>
                {property.badge}
              </span>
            </div>
          )}
          
          {/* Price - Bottom Left */}
          <div className="absolute bottom-3 left-3">
            <span className="bg-[#1A1A1A]/80 backdrop-blur-sm text-white font-mono text-lg font-semibold px-3 py-1.5">
              ${property.price.toLocaleString()}
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 border-b-2 border-transparent group-hover:border-[#D4AF37] transition-colors duration-300">
          <h3 className="font-serif text-lg text-[#1A1A1A] truncate group-hover:text-[#C8102E] transition-colors">
            {property.title}
          </h3>
          
          {/* Specs Row */}
          <div className="flex items-center gap-3 mt-2 text-[#4A4A4A] text-sm">
            <span className="flex items-center gap-1">
              <Maximize size={14} className="text-[#9A9A9A]" />
              {property.area} m²
            </span>
            {property.bedrooms && (
              <span className="flex items-center gap-1">
                <BedDouble size={14} className="text-[#9A9A9A]" />
                {property.bedrooms} Dorm.
              </span>
            )}
            {property.bathrooms && (
              <span className="flex items-center gap-1">
                <Bath size={14} className="text-[#9A9A9A]" />
                {property.bathrooms} Baños
              </span>
            )}
            {property.parking && (
              <span className="flex items-center gap-1">
                <Car size={14} className="text-[#9A9A9A]" />
                {property.parking}
              </span>
            )}
          </div>
          
          {/* Location */}
          <div className="flex items-center gap-1.5 mt-2 text-[#9A9A9A] text-sm">
            <MapPin size={14} />
            <span>{property.department}, {property.location}</span>
          </div>
          
          {/* Posted Time */}
          {!compact && (
            <div className="flex items-center gap-1.5 mt-2 text-[#9A9A9A] text-xs">
              <Clock size={12} />
              <span>Publicado hace {property.postedAgo}</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
