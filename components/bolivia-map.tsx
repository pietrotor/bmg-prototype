'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { departments } from '@/lib/data'

// Bolivia department SVG paths - simplified representations
const departmentPaths: Record<string, { d: string; cx: number; cy: number }> = {
  'Pando': {
    d: 'M50,20 L120,15 L130,50 L100,80 L50,70 Z',
    cx: 85,
    cy: 45
  },
  'Beni': {
    d: 'M100,80 L130,50 L180,60 L200,120 L150,180 L80,150 L70,100 Z',
    cx: 135,
    cy: 115
  },
  'La Paz': {
    d: 'M50,70 L100,80 L70,100 L80,150 L40,170 L20,120 Z',
    cx: 55,
    cy: 120
  },
  'Cochabamba': {
    d: 'M80,150 L150,180 L160,220 L120,240 L70,210 L60,170 Z',
    cx: 110,
    cy: 195
  },
  'Oruro': {
    d: 'M40,170 L80,150 L60,170 L70,210 L50,250 L20,220 Z',
    cx: 50,
    cy: 200
  },
  'Potosí': {
    d: 'M50,250 L70,210 L120,240 L140,290 L100,330 L40,300 Z',
    cx: 85,
    cy: 275
  },
  'Santa Cruz': {
    d: 'M150,180 L200,120 L280,140 L300,220 L260,300 L180,280 L160,220 Z',
    cx: 220,
    cy: 210
  },
  'Chuquisaca': {
    d: 'M120,240 L160,220 L180,280 L160,320 L140,290 Z',
    cx: 150,
    cy: 270
  },
  'Tarija': {
    d: 'M100,330 L140,290 L160,320 L150,370 L100,380 Z',
    cx: 130,
    cy: 345
  }
}

export function BoliviaMap() {
  const [hoveredDept, setHoveredDept] = useState<string | null>(null)
  const activeDept = departments.find(d => d.name === hoveredDept)

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl text-[#1A1A1A] mb-2">
            Explora por Departamento
          </h2>
          <div className="w-10 h-0.5 bg-[#D4AF37]" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Map - 60% */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <svg
                viewBox="0 0 320 400"
                className="w-full max-w-lg mx-auto"
                style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.1))' }}
              >
                {/* Background */}
                <rect x="0" y="0" width="320" height="400" fill="#FAFAFA" rx="8" />
                
                {Object.entries(departmentPaths).map(([name, { d, cx, cy }]) => {
                  const deptData = departments.find(dept => dept.name === name)
                  const isHovered = hoveredDept === name
                  
                  return (
                    <g key={name}>
                      {/* Department shape */}
                      <motion.path
                        d={d}
                        fill={isHovered ? 'rgba(200, 16, 46, 0.2)' : '#E5E5E5'}
                        stroke={isHovered ? '#C8102E' : '#9A9A9A'}
                        strokeWidth={isHovered ? 2 : 1}
                        className="cursor-pointer transition-colors duration-200"
                        onMouseEnter={() => setHoveredDept(name)}
                        onMouseLeave={() => setHoveredDept(null)}
                        whileHover={{ scale: 1.02 }}
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                      />
                      
                      {/* Property count badge */}
                      <g
                        className="cursor-pointer pointer-events-none"
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isHovered ? 18 : 14}
                          fill={isHovered ? '#C8102E' : '#1A1A1A'}
                          className="transition-all duration-200"
                        />
                        <text
                          x={cx}
                          y={cy + 4}
                          textAnchor="middle"
                          fill="white"
                          fontSize={isHovered ? 12 : 10}
                          fontWeight="600"
                          className="transition-all duration-200"
                        >
                          {deptData?.count || 0}
                        </text>
                      </g>
                      
                      {/* Department label on hover */}
                      {isHovered && (
                        <text
                          x={cx}
                          y={cy - 25}
                          textAnchor="middle"
                          fill="#1A1A1A"
                          fontSize="11"
                          fontWeight="500"
                          className="pointer-events-none"
                        >
                          {name}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>
            </motion.div>
          </div>

          {/* Info Card - 40% */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredDept || 'default'}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-[#E5E5E5] p-6 lg:p-8 sticky top-24"
              >
                {activeDept ? (
                  <>
                    <h3 className="font-serif text-2xl lg:text-3xl text-[#1A1A1A] mb-4">
                      {activeDept.name}
                    </h3>
                    
                    <div className="space-y-4 mb-6">
                      <div>
                        <span className="text-[#9A9A9A] text-sm">Propiedades disponibles</span>
                        <p className="text-3xl font-serif text-[#C8102E]">{activeDept.count}</p>
                      </div>
                      
                      <div>
                        <span className="text-[#9A9A9A] text-sm">Rango de precios</span>
                        <p className="text-lg text-[#1A1A1A]">
                          <span className="font-mono">${activeDept.priceRange.min.toLocaleString()}</span>
                          {' — '}
                          <span className="font-mono">${activeDept.priceRange.max.toLocaleString()}</span>
                        </p>
                      </div>
                      
                      <div>
                        <span className="text-[#9A9A9A] text-sm">Tipos principales</span>
                        <p className="text-[#4A4A4A]">Casas, Departamentos, Terrenos</p>
                      </div>
                    </div>
                    
                    <Link
                      href={`/propiedades?department=${encodeURIComponent(activeDept.name)}`}
                      className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A00D24] text-white px-6 py-3 font-medium transition-all duration-200 hover:-translate-y-0.5"
                    >
                      Explorar {activeDept.name}
                      <ArrowRight size={18} />
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-[#FAFAFA] rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-[#9A9A9A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">
                      Selecciona un departamento
                    </h3>
                    <p className="text-[#9A9A9A] text-sm">
                      Pasa el cursor sobre el mapa para ver las propiedades disponibles en cada región
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
