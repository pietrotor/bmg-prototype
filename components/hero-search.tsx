'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, MapPin, DollarSign, BedDouble, ChevronDown, X,
  Home, Building2, LandPlot, Briefcase, Store, LayoutGrid, Check,
  SlidersHorizontal
} from 'lucide-react'
import { departments, propertyTypes } from '@/lib/data'

const typeConfig = [
  { name: 'Todos', icon: LayoutGrid },
  { name: 'Casa', icon: Home },
  { name: 'Departamento', icon: Building2 },
  { name: 'Terreno', icon: LandPlot },
  { name: 'Oficina', icon: Briefcase },
  { name: 'Local Comercial', icon: Store },
] as const

const priceRanges = [
  { label: 'Cualquier precio', min: '', max: '' },
  { label: 'Hasta $30,000', min: '', max: '30000' },
  { label: '$30,000 — $80,000', min: '30000', max: '80000' },
  { label: '$80,000 — $150,000', min: '80000', max: '150000' },
  { label: '$150,000 — $300,000', min: '150000', max: '300000' },
  { label: 'Más de $300,000', min: '300000', max: '' },
]

const bedroomOptions = [
  { label: 'Cualquiera', value: '' },
  { label: '1+', value: '1' },
  { label: '2+', value: '2' },
  { label: '3+', value: '3' },
  { label: '4+', value: '4' },
]

type DropdownId = 'location' | 'price' | 'bedrooms' | null

export function HeroSearch() {
  const [selectedType, setSelectedType] = useState('Todos')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedPrice, setSelectedPrice] = useState(priceRanges[0])
  const [selectedBedrooms, setSelectedBedrooms] = useState(bedroomOptions[0])
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = (id: DropdownId) => {
    setOpenDropdown(prev => prev === id ? null : id)
  }

  const buildSearchUrl = () => {
    const params = new URLSearchParams()
    if (selectedDepartment) params.set('department', selectedDepartment)
    if (selectedType !== 'Todos') params.set('type', selectedType)
    if (selectedBedrooms.value) params.set('bedrooms', selectedBedrooms.value)
    if (selectedPrice.min) params.set('priceMin', selectedPrice.min)
    if (selectedPrice.max) params.set('priceMax', selectedPrice.max)
    const qs = params.toString()
    return `/propiedades${qs ? `?${qs}` : ''}`
  }

  const activeFilterCount = [
    selectedDepartment,
    selectedType !== 'Todos' ? selectedType : '',
    selectedPrice.min || selectedPrice.max ? 'price' : '',
    selectedBedrooms.value,
  ].filter(Boolean).length

  const deptData = departments.find(d => d.name === selectedDepartment)
  const totalProperties = selectedDepartment
    ? (deptData?.count ?? 0)
    : propertyTypes.reduce((sum, t) => sum + t.count, 0)

  return (
    <div ref={containerRef} className="w-full max-w-4xl mx-auto">
      {/* Property Type Tabs */}
      <div className="inline-flex items-center mx-auto gap-1 mb-3 bg-black/40 backdrop-blur-md rounded-full p-1 border border-white/10">
        {typeConfig.map(({ name, icon: Icon }) => {
          const isActive = selectedType === name
          return (
            <button
              key={name}
              onClick={() => setSelectedType(name)}
              className={`
                relative flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium
                transition-all duration-200 rounded-full
                ${isActive
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/80'
                }
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTypeTab"
                  className="absolute inset-0 bg-white/20 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.1)]"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Icon size={14} strokeWidth={isActive ? 2.5 : 2} />
                <span className="hidden sm:inline">{name}</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Search Container */}
      <div className="relative bg-white/[0.07] backdrop-blur-xl border border-white/[0.15] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] overflow-visible">
        {/* Search Row */}
        <div className="flex flex-col lg:flex-row">
          {/* Location Filter */}
          <FilterButton
            icon={MapPin}
            label="Ubicación"
            value={selectedDepartment || 'Todo Bolivia'}
            isOpen={openDropdown === 'location'}
            onClick={() => toggleDropdown('location')}
            className="lg:flex-[1.2] border-b lg:border-b-0 lg:border-r border-white/10"
          />

          {/* Price Filter */}
          <FilterButton
            icon={DollarSign}
            label="Precio"
            value={selectedPrice.label}
            isOpen={openDropdown === 'price'}
            onClick={() => toggleDropdown('price')}
            className="lg:flex-[1.2] border-b lg:border-b-0 lg:border-r border-white/10"
          />

          {/* Bedrooms Filter */}
          <FilterButton
            icon={BedDouble}
            label="Habitaciones"
            value={selectedBedrooms.label === 'Cualquiera' ? 'Cualquiera' : `${selectedBedrooms.label} hab.`}
            isOpen={openDropdown === 'bedrooms'}
            onClick={() => toggleDropdown('bedrooms')}
            className="lg:flex-1 border-b lg:border-b-0 lg:border-r border-white/10"
          />

          {/* Search Button */}
          <Link
            href={buildSearchUrl()}
            className="flex items-center justify-center gap-2.5 px-8 py-4 lg:py-0
              bg-[#C8102E] hover:bg-[#A00D24] text-white font-semibold text-sm
              transition-all duration-250 hover:shadow-[0_4px_20px_rgba(200,16,46,0.4)]
              lg:rounded-r-2xl group"
          >
            <Search size={18} className="transition-transform duration-200 group-hover:scale-110" />
            <span>Buscar</span>
          </Link>
        </div>

        {/* Dropdown Panels */}
        <AnimatePresence>
          {openDropdown === 'location' && (
            <DropdownPanel>
              <div className="p-2">
                <button
                  onClick={() => {
                    setSelectedDepartment('')
                    setOpenDropdown(null)
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    !selectedDepartment
                      ? 'bg-[#C8102E]/10 text-[#C8102E] font-medium'
                      : 'text-[#4A4A4A] hover:bg-[#FAFAFA]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <MapPin size={14} className="text-[#9A9A9A]" />
                    Todo Bolivia
                  </span>
                  <span className="text-xs text-[#9A9A9A] font-mono">110+</span>
                </button>

                <div className="h-px bg-[#E5E5E5] my-1" />

                {departments.map(dept => (
                  <button
                    key={dept.name}
                    onClick={() => {
                      setSelectedDepartment(dept.name)
                      setOpenDropdown(null)
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      selectedDepartment === dept.name
                        ? 'bg-[#C8102E]/10 text-[#C8102E] font-medium'
                        : 'text-[#4A4A4A] hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <MapPin size={14} className={selectedDepartment === dept.name ? 'text-[#C8102E]' : 'text-[#9A9A9A]'} />
                      {dept.name}
                    </span>
                    <span className="text-xs text-[#9A9A9A] font-mono">{dept.count}</span>
                  </button>
                ))}
              </div>
            </DropdownPanel>
          )}

          {openDropdown === 'price' && (
            <DropdownPanel>
              <div className="p-2">
                {priceRanges.map((range, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedPrice(range)
                      setOpenDropdown(null)
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      selectedPrice === range
                        ? 'bg-[#C8102E]/10 text-[#C8102E] font-medium'
                        : 'text-[#4A4A4A] hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <span>{range.label}</span>
                    {selectedPrice === range && <Check size={14} className="text-[#C8102E]" />}
                  </button>
                ))}

                <div className="h-px bg-[#E5E5E5] my-2" />

                <p className="px-3 text-xs text-[#9A9A9A] mb-2">Rango personalizado (USD)</p>
                <div className="flex items-center gap-2 px-3">
                  <input
                    type="text"
                    placeholder="Mín."
                    className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg px-3 py-2 text-sm font-mono text-[#4A4A4A] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E]"
                  />
                  <span className="text-[#9A9A9A] text-xs">—</span>
                  <input
                    type="text"
                    placeholder="Máx."
                    className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg px-3 py-2 text-sm font-mono text-[#4A4A4A] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E]"
                  />
                </div>
              </div>
            </DropdownPanel>
          )}

          {openDropdown === 'bedrooms' && (
            <DropdownPanel>
              <div className="p-3">
                <div className="grid grid-cols-5 gap-2">
                  {bedroomOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSelectedBedrooms(opt)
                        setOpenDropdown(null)
                      }}
                      className={`flex items-center justify-center py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        selectedBedrooms.value === opt.value
                          ? 'bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25'
                          : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-[#E5E5E5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </DropdownPanel>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Info Bar */}
      <div className="flex items-center justify-between mt-3 px-2">
        <p className="text-white/50 text-xs sm:text-sm">
          <span className="font-mono text-white/70 font-medium">{totalProperties}+</span>{' '}
          propiedades disponibles
          {selectedDepartment && <> en <span className="text-white/70">{selectedDepartment}</span></>}
        </p>

        {activeFilterCount > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => {
              setSelectedType('Todos')
              setSelectedDepartment('')
              setSelectedPrice(priceRanges[0])
              setSelectedBedrooms(bedroomOptions[0])
            }}
            className="flex items-center gap-1.5 text-white/50 hover:text-white/80 text-xs transition-colors"
          >
            <X size={12} />
            Limpiar filtros ({activeFilterCount})
          </motion.button>
        )}
      </div>
    </div>
  )
}

function FilterButton({
  icon: Icon,
  label,
  value,
  isOpen,
  onClick,
  className = '',
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string
  value: string
  isOpen: boolean
  onClick: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-3 px-5 py-4 text-left group
        transition-all duration-200
        ${isOpen ? 'bg-white/10' : 'hover:bg-white/[0.06]'}
        ${className}
      `}
    >
      <div className={`flex-shrink-0 transition-colors duration-200 ${
        isOpen ? 'text-[#D4AF37]' : 'text-white/40 group-hover:text-white/60'
      }`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-white/40 mb-0.5">{label}</p>
        <p className={`text-sm truncate transition-colors duration-200 ${
          isOpen ? 'text-white font-medium' : 'text-white/80'
        }`}>
          {value}
        </p>
      </div>
      <ChevronDown
        size={14}
        className={`flex-shrink-0 text-white/30 transition-transform duration-200 ${
          isOpen ? 'rotate-180 text-white/60' : ''
        }`}
      />
    </button>
  )
}

function DropdownPanel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15 }}
      className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-[#E5E5E5] overflow-hidden z-50"
    >
      <div className="max-h-[320px] overflow-y-auto scrollbar-thin">{children}</div>
    </motion.div>
  )
}
