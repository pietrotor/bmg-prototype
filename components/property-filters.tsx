'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, X, Home, Building2, LandPlot, Briefcase, Store,
  BedDouble, Bath, Landmark, Check, RotateCcw
} from 'lucide-react'
import { departments, propertyTypes, banks } from '@/lib/data'

const typeIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Casa: Home,
  Departamento: Building2,
  Terreno: LandPlot,
  Oficina: Briefcase,
  'Local Comercial': Store,
}

const pricePresets = [
  { label: 'Hasta $50k', min: '', max: '50000' },
  { label: '$50k–150k', min: '50000', max: '150000' },
  { label: '$150k–300k', min: '150000', max: '300000' },
  { label: '$300k+', min: '300000', max: '' },
]

interface PropertyFiltersProps {
  selectedDepartments: string[]
  setSelectedDepartments: React.Dispatch<React.SetStateAction<string[]>>
  selectedTypes: string[]
  setSelectedTypes: React.Dispatch<React.SetStateAction<string[]>>
  selectedBanks: string[]
  setSelectedBanks: React.Dispatch<React.SetStateAction<string[]>>
  priceRange: { min: string; max: string }
  setPriceRange: React.Dispatch<React.SetStateAction<{ min: string; max: string }>>
  bedrooms: number | null
  setBedrooms: React.Dispatch<React.SetStateAction<number | null>>
  bathrooms: number | null
  setBathrooms: React.Dispatch<React.SetStateAction<number | null>>
  resultCount: number
  totalCount: number
  onClearAll: () => void
}

export function PropertyFilters({
  selectedDepartments, setSelectedDepartments,
  selectedTypes, setSelectedTypes,
  selectedBanks, setSelectedBanks,
  priceRange, setPriceRange,
  bedrooms, setBedrooms,
  bathrooms, setBathrooms,
  resultCount, totalCount,
  onClearAll,
}: PropertyFiltersProps) {
  const activeCount = [
    selectedDepartments.length > 0,
    selectedTypes.length > 0,
    selectedBanks.length > 0,
    priceRange.min || priceRange.max,
    bedrooms !== null,
    bathrooms !== null,
  ].filter(Boolean).length

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#F0F0F0] bg-[#FAFAFA]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
              <Landmark size={15} className="text-[#C8102E]" />
            </div>
            <div>
              <h2 className="font-semibold text-[#1A1A1A] text-sm">Filtros</h2>
              <p className="text-[11px] text-[#9A9A9A]">
                <span className="font-mono font-medium text-[#C8102E]">{resultCount}</span> de {totalCount} propiedades
              </p>
            </div>
          </div>
          {activeCount > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1 text-xs text-[#9A9A9A] hover:text-[#C8102E] transition-colors"
            >
              <RotateCcw size={11} />
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Filter Sections */}
      <div className="divide-y divide-[#F0F0F0]">
        {/* Property Type — Visual Grid */}
        <FilterSection title="Tipo de inmueble" defaultOpen count={selectedTypes.length}>
          <div className="grid grid-cols-3 gap-1.5">
            {propertyTypes.map(type => {
              const Icon = typeIcons[type.name]
              const isActive = selectedTypes.includes(type.name)
              return (
                <button
                  key={type.name}
                  onClick={() => toggleItem(selectedTypes, setSelectedTypes, type.name)}
                  className={`
                    relative flex flex-col items-center gap-1 py-3 px-1 rounded-lg text-center
                    transition-all duration-200 group
                    ${isActive
                      ? 'bg-[#C8102E] text-white shadow-sm'
                      : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-transparent hover:border-[#E5E5E5]'
                    }
                  `}
                >
                  {Icon && <Icon size={16} className={isActive ? 'text-white' : 'text-[#9A9A9A] group-hover:text-[#4A4A4A]'} />}
                  <span className="text-[10px] font-medium leading-tight">{type.name}</span>
                  <span className={`text-[9px] font-mono ${isActive ? 'text-white/70' : 'text-[#9A9A9A]'}`}>
                    {type.count}
                  </span>
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Department — Custom Checkboxes */}
        <FilterSection title="Ubicación" defaultOpen count={selectedDepartments.length}>
          <div className="space-y-0.5">
            {departments.map(dept => {
              const isActive = selectedDepartments.includes(dept.name)
              return (
                <button
                  key={dept.name}
                  onClick={() => toggleItem(selectedDepartments, setSelectedDepartments, dept.name)}
                  className={`
                    w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-sm
                    transition-all duration-150
                    ${isActive
                      ? 'bg-[#C8102E]/[0.06] text-[#1A1A1A]'
                      : 'hover:bg-[#FAFAFA] text-[#4A4A4A]'
                    }
                  `}
                >
                  <span className={`
                    flex-shrink-0 w-4 h-4 rounded flex items-center justify-center border transition-all duration-150
                    ${isActive
                      ? 'bg-[#C8102E] border-[#C8102E]'
                      : 'border-[#D5D5D5] bg-white'
                    }
                  `}>
                    {isActive && <Check size={10} className="text-white" strokeWidth={3} />}
                  </span>
                  <span className={`flex-1 ${isActive ? 'font-medium' : ''}`}>{dept.name}</span>
                  <span className="text-[11px] font-mono text-[#9A9A9A] tabular-nums">{dept.count}</span>
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Price Range — Presets + Custom */}
        <FilterSection title="Precio (USD)" count={priceRange.min || priceRange.max ? 1 : 0}>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {pricePresets.map((preset, i) => {
                const isActive = priceRange.min === preset.min && priceRange.max === preset.max
                return (
                  <button
                    key={i}
                    onClick={() => {
                      if (isActive) {
                        setPriceRange({ min: '', max: '' })
                      } else {
                        setPriceRange({ min: preset.min, max: preset.max })
                      }
                    }}
                    className={`
                      py-2 px-2 rounded-lg text-xs font-medium transition-all duration-200
                      ${isActive
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-transparent hover:border-[#E5E5E5]'
                      }
                    `}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9A9A9A] text-xs">$</span>
                <input
                  type="text"
                  placeholder="Mín"
                  value={priceRange.min ? Number(priceRange.min).toLocaleString() : ''}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '')
                    setPriceRange(prev => ({ ...prev, min: val }))
                  }}
                  className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg pl-6 pr-2 py-2 text-xs font-mono text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow"
                />
              </div>
              <div className="w-4 h-px bg-[#D5D5D5]" />
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9A9A9A] text-xs">$</span>
                <input
                  type="text"
                  placeholder="Máx"
                  value={priceRange.max ? Number(priceRange.max).toLocaleString() : ''}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '')
                    setPriceRange(prev => ({ ...prev, max: val }))
                  }}
                  className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg pl-6 pr-2 py-2 text-xs font-mono text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-shadow"
                />
              </div>
            </div>
          </div>
        </FilterSection>

        {/* Bedrooms */}
        <FilterSection title="Dormitorios" count={bedrooms !== null ? 1 : 0}>
          <div className="flex gap-1.5">
            {[
              { label: 'Todos', value: null },
              { label: '1+', value: 1 },
              { label: '2+', value: 2 },
              { label: '3+', value: 3 },
              { label: '4+', value: 4 },
            ].map(opt => {
              const isActive = bedrooms === opt.value
              return (
                <button
                  key={opt.label}
                  onClick={() => setBedrooms(opt.value)}
                  className={`
                    flex-1 flex items-center justify-center gap-1 py-2.5 rounded-lg text-xs font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-[#1A1A1A] text-white shadow-sm'
                      : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-transparent hover:border-[#E5E5E5]'
                    }
                  `}
                >
                  {opt.value !== null && <BedDouble size={12} className={isActive ? 'text-white/70' : 'text-[#9A9A9A]'} />}
                  {opt.label}
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Bathrooms */}
        <FilterSection title="Baños" count={bathrooms !== null ? 1 : 0}>
          <div className="flex gap-1.5">
            {[
              { label: 'Todos', value: null },
              { label: '1+', value: 1 },
              { label: '2+', value: 2 },
              { label: '3+', value: 3 },
              { label: '4+', value: 4 },
            ].map(opt => {
              const isActive = bathrooms === opt.value
              return (
                <button
                  key={opt.label}
                  onClick={() => setBathrooms(opt.value)}
                  className={`
                    flex-1 flex items-center justify-center gap-1 py-2.5 rounded-lg text-xs font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-[#1A1A1A] text-white shadow-sm'
                      : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-transparent hover:border-[#E5E5E5]'
                    }
                  `}
                >
                  {opt.value !== null && <Bath size={12} className={isActive ? 'text-white/70' : 'text-[#9A9A9A]'} />}
                  {opt.label}
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Bank */}
        <FilterSection title="Banco de origen" count={selectedBanks.length}>
          <div className="grid grid-cols-2 gap-1.5">
            {banks.map(bank => {
              const isActive = selectedBanks.includes(bank)
              return (
                <button
                  key={bank}
                  onClick={() => toggleItem(selectedBanks, setSelectedBanks, bank)}
                  className={`
                    flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-xs font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-[#1A1A1A] text-white shadow-sm'
                      : 'bg-[#FAFAFA] text-[#4A4A4A] hover:bg-[#F0F0F0] border border-transparent hover:border-[#E5E5E5]'
                    }
                  `}
                >
                  <Landmark size={12} className={isActive ? 'text-white/70' : 'text-[#9A9A9A]'} />
                  {bank}
                </button>
              )
            })}
          </div>
        </FilterSection>
      </div>

      {/* Footer */}
      {activeCount > 0 && (
        <div className="px-5 py-3 border-t border-[#F0F0F0] bg-[#FAFAFA]">
          <button
            onClick={onClearAll}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-xs text-[#9A9A9A] hover:text-[#C8102E] transition-colors"
          >
            <RotateCcw size={11} />
            Limpiar todos los filtros ({activeCount})
          </button>
        </div>
      )}
    </div>
  )
}

/* ── Mobile Filter Sheet ──────────────────────────────── */

interface MobileFiltersProps extends PropertyFiltersProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileFilterSheet({
  isOpen, onClose,
  selectedDepartments, setSelectedDepartments,
  selectedTypes, setSelectedTypes,
  selectedBanks, setSelectedBanks,
  priceRange, setPriceRange,
  bedrooms, setBedrooms,
  bathrooms, setBathrooms,
  resultCount, totalCount,
  onClearAll,
}: MobileFiltersProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white z-50 lg:hidden max-h-[85vh] rounded-t-2xl flex flex-col"
          >
            {/* Sheet handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-[#E5E5E5]" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#F0F0F0]">
              <div>
                <h2 className="font-semibold text-[#1A1A1A]">Filtros</h2>
                <p className="text-xs text-[#9A9A9A]">
                  <span className="font-mono font-medium text-[#C8102E]">{resultCount}</span> resultados
                </p>
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F0F0F0] transition-colors">
                <X size={18} className="text-[#9A9A9A]" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="p-5 space-y-5">
                {/* Types — horizontal scroll chips */}
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Tipo de inmueble</p>
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map(type => {
                      const Icon = typeIcons[type.name]
                      const isActive = selectedTypes.includes(type.name)
                      return (
                        <button
                          key={type.name}
                          onClick={() => toggleItem(selectedTypes, setSelectedTypes, type.name)}
                          className={`
                            flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
                            transition-all duration-200
                            ${isActive
                              ? 'bg-[#C8102E] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                            }
                          `}
                        >
                          {Icon && <Icon size={14} />}
                          {type.name}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Departments — wrap chips */}
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Ubicación</p>
                  <div className="flex flex-wrap gap-2">
                    {departments.map(dept => {
                      const isActive = selectedDepartments.includes(dept.name)
                      return (
                        <button
                          key={dept.name}
                          onClick={() => toggleItem(selectedDepartments, setSelectedDepartments, dept.name)}
                          className={`
                            px-3 py-2 rounded-full text-sm font-medium transition-all duration-200
                            ${isActive
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                            }
                          `}
                        >
                          {dept.name}
                          <span className={`ml-1 text-xs ${isActive ? 'text-white/60' : 'text-[#9A9A9A]'}`}>{dept.count}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Price presets */}
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Precio</p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {pricePresets.map((preset, i) => {
                      const isActive = priceRange.min === preset.min && priceRange.max === preset.max
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            if (isActive) setPriceRange({ min: '', max: '' })
                            else setPriceRange({ min: preset.min, max: preset.max })
                          }}
                          className={`
                            py-2.5 rounded-xl text-sm font-medium transition-all
                            ${isActive
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                            }
                          `}
                        >
                          {preset.label}
                        </button>
                      )
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="$ Mín"
                      value={priceRange.min ? `$${Number(priceRange.min).toLocaleString()}` : ''}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '')
                        setPriceRange(prev => ({ ...prev, min: val }))
                      }}
                      className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl px-3 py-2.5 text-sm font-mono text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30"
                    />
                    <div className="w-3 h-px bg-[#D5D5D5]" />
                    <input
                      type="text"
                      placeholder="$ Máx"
                      value={priceRange.max ? `$${Number(priceRange.max).toLocaleString()}` : ''}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '')
                        setPriceRange(prev => ({ ...prev, max: val }))
                      }}
                      className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl px-3 py-2.5 text-sm font-mono text-[#4A4A4A] placeholder:text-[#BEBEBE] focus:outline-none focus:ring-1 focus:ring-[#C8102E]/30"
                    />
                  </div>
                </div>

                {/* Bedrooms + Bathrooms row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Dormitorios</p>
                    <div className="flex gap-1">
                      {[null, 1, 2, 3, 4].map(v => (
                        <button
                          key={v ?? 'all'}
                          onClick={() => setBedrooms(v)}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${
                            bedrooms === v
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                          }`}
                        >
                          {v === null ? '—' : `${v}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Baños</p>
                    <div className="flex gap-1">
                      {[null, 1, 2, 3, 4].map(v => (
                        <button
                          key={v ?? 'all'}
                          onClick={() => setBathrooms(v)}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${
                            bathrooms === v
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                          }`}
                        >
                          {v === null ? '—' : `${v}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Banks */}
                <div>
                  <p className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wide mb-2.5">Banco de origen</p>
                  <div className="flex flex-wrap gap-2">
                    {banks.map(bank => {
                      const isActive = selectedBanks.includes(bank)
                      return (
                        <button
                          key={bank}
                          onClick={() => toggleItem(selectedBanks, setSelectedBanks, bank)}
                          className={`
                            flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all
                            ${isActive
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#FAFAFA] text-[#4A4A4A] border border-[#E5E5E5]'
                            }
                          `}
                        >
                          <Landmark size={13} />
                          {bank}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky bottom actions */}
            <div className="border-t border-[#F0F0F0] px-5 py-4 flex gap-3 bg-white">
              <button
                onClick={onClearAll}
                className="flex-1 py-3 text-sm font-medium text-[#4A4A4A] bg-[#FAFAFA] rounded-xl hover:bg-[#F0F0F0] transition-colors"
              >
                Limpiar todo
              </button>
              <button
                onClick={onClose}
                className="flex-[2] py-3 text-sm font-semibold text-white bg-[#C8102E] rounded-xl hover:bg-[#A00D24] transition-colors"
              >
                Ver {resultCount} propiedades
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ── Accordion Section ────────────────────────────────── */

function FilterSection({
  title,
  children,
  defaultOpen = false,
  count = 0,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
  count?: number
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#FAFAFA]/50 transition-colors group"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#1A1A1A]">{title}</span>
          {count > 0 && (
            <span className="min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-[#C8102E] text-white text-[10px] font-semibold px-1">
              {count}
            </span>
          )}
        </div>
        <ChevronDown
          size={14}
          className={`text-[#9A9A9A] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Helpers ──────────────────────────────────────────── */

function toggleItem(
  array: string[],
  setArray: React.Dispatch<React.SetStateAction<string[]>>,
  value: string
) {
  if (array.includes(value)) {
    setArray(array.filter(v => v !== value))
  } else {
    setArray([...array, value])
  }
}
