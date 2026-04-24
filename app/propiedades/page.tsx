'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, ChevronDown, ChevronRight, Grid3X3, List, Map, 
  SlidersHorizontal, MapPin, Home, Search, ArrowRight
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PropertyCard } from '@/components/property-card'
import { PropertyFilters, MobileFilterSheet } from '@/components/property-filters'
import { properties } from '@/lib/data'

function PropertiesContent() {
  const searchParams = useSearchParams()
  const initialDepartment = searchParams.get('department') || ''
  const initialType = searchParams.get('type') || ''

  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid')
  const [sortBy, setSortBy] = useState('recent')
  
  // Filter states
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(
    initialDepartment ? [initialDepartment] : []
  )
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    initialType ? [initialType] : []
  )
  const [selectedBanks, setSelectedBanks] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [bedrooms, setBedrooms] = useState<number | null>(null)
  const [bathrooms, setBathrooms] = useState<number | null>(null)

  // Filter properties
  const filteredProperties = useMemo(() => {
    let result = [...properties]

    if (selectedDepartments.length > 0) {
      result = result.filter(p => selectedDepartments.includes(p.department))
    }

    if (selectedTypes.length > 0) {
      result = result.filter(p => selectedTypes.includes(p.type))
    }

    if (selectedBanks.length > 0) {
      result = result.filter(p => selectedBanks.includes(p.bank))
    }

    if (priceRange.min) {
      result = result.filter(p => p.price >= parseInt(priceRange.min))
    }

    if (priceRange.max) {
      result = result.filter(p => p.price <= parseInt(priceRange.max))
    }

    if (bedrooms) {
      result = result.filter(p => p.bedrooms && p.bedrooms >= bedrooms)
    }

    if (bathrooms) {
      result = result.filter(p => p.bathrooms && p.bathrooms >= bathrooms)
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'area':
        result.sort((a, b) => b.area - a.area)
        break
      default:
        // Keep original order (most recent)
        break
    }

    return result
  }, [selectedDepartments, selectedTypes, selectedBanks, priceRange, bedrooms, bathrooms, sortBy])

  const activeFilters = [
    ...selectedDepartments.map(d => ({ type: 'department', value: d })),
    ...selectedTypes.map(t => ({ type: 'type', value: t })),
    ...selectedBanks.map(b => ({ type: 'bank', value: b })),
    ...(priceRange.min || priceRange.max ? [{ type: 'price', value: `$${priceRange.min || '0'} - $${priceRange.max || '∞'}` }] : []),
    ...(bedrooms ? [{ type: 'bedrooms', value: `${bedrooms}+ Dorm.` }] : []),
    ...(bathrooms ? [{ type: 'bathrooms', value: `${bathrooms}+ Baños` }] : []),
  ]

  const removeFilter = (type: string, value: string) => {
    switch (type) {
      case 'department':
        setSelectedDepartments(prev => prev.filter(d => d !== value))
        break
      case 'type':
        setSelectedTypes(prev => prev.filter(t => t !== value))
        break
      case 'bank':
        setSelectedBanks(prev => prev.filter(b => b !== value))
        break
      case 'price':
        setPriceRange({ min: '', max: '' })
        break
      case 'bedrooms':
        setBedrooms(null)
        break
      case 'bathrooms':
        setBathrooms(null)
        break
    }
  }

  const clearAllFilters = () => {
    setSelectedDepartments([])
    setSelectedTypes([])
    setSelectedBanks([])
    setPriceRange({ min: '', max: '' })
    setBedrooms(null)
    setBathrooms(null)
  }

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />

      {/* Spacer for fixed nav */}
      <div className="h-16 lg:h-20" />

      {/* Sticky Toolbar */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 gap-3">
            {/* Left: Breadcrumb + Mobile filter toggle */}
            <div className="flex items-center gap-3 min-w-0">
              <nav className="hidden sm:flex items-center gap-1.5 text-[13px] text-[#9A9A9A] flex-shrink-0">
                <Link href="/" className="hover:text-[#C8102E] transition-colors">Inicio</Link>
                <ChevronRight size={12} />
                <span className="text-[#1A1A1A] font-medium">Propiedades</span>
                {selectedDepartments.length === 1 && (
                  <>
                    <ChevronRight size={12} />
                    <span className="text-[#1A1A1A] font-medium">{selectedDepartments[0]}</span>
                  </>
                )}
              </nav>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="relative flex lg:hidden items-center gap-2 px-3 py-1.5 bg-[#FAFAFA] rounded-lg border border-[#E5E5E5] text-sm font-medium text-[#1A1A1A]"
              >
                <SlidersHorizontal size={15} />
                Filtros
                {activeFilters.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-[#C8102E] text-white text-[10px] font-bold px-1">
                    {activeFilters.length}
                  </span>
                )}
              </button>

              {/* Active filter pills */}
              <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto min-w-0 ml-2">
                <AnimatePresence>
                  {activeFilters.map(filter => (
                    <motion.button
                      key={`${filter.type}-${filter.value}`}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.15 }}
                      onClick={() => removeFilter(filter.type, filter.value)}
                      className="flex items-center gap-1 bg-[#C8102E]/[0.07] text-[#C8102E] px-2.5 py-1 rounded-full text-xs font-medium hover:bg-[#C8102E]/15 transition-colors whitespace-nowrap"
                    >
                      {filter.value}
                      <X size={12} strokeWidth={2.5} />
                    </motion.button>
                  ))}
                </AnimatePresence>
                {activeFilters.length > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-[11px] text-[#9A9A9A] hover:text-[#C8102E] transition-colors whitespace-nowrap ml-1"
                  >
                    Limpiar
                  </button>
                )}
              </div>
            </div>

            {/* Right: Sort + View controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg px-3 py-1.5 pr-7 text-[13px] text-[#4A4A4A] cursor-pointer focus:outline-none focus:border-[#C8102E] transition-colors"
                >
                  <option value="recent">Más recientes</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                  <option value="area">Mayor superficie</option>
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9A9A9A] pointer-events-none" />
              </div>

              <div className="hidden sm:flex rounded-lg border border-[#E5E5E5] overflow-hidden">
                {([
                  { mode: 'grid' as const, icon: Grid3X3, label: 'Cuadrícula' },
                  { mode: 'list' as const, icon: List, label: 'Lista' },
                  { mode: 'map' as const, icon: Map, label: 'Mapa' },
                ] as const).map(({ mode, icon: Icon, label }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`p-1.5 transition-colors ${
                      viewMode === mode
                        ? 'bg-[#1A1A1A] text-white'
                        : 'text-[#9A9A9A] hover:text-[#4A4A4A] hover:bg-[#FAFAFA]'
                    }`}
                    aria-label={label}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto overscroll-contain scrollbar-thin">
              <PropertyFilters
                selectedDepartments={selectedDepartments}
                setSelectedDepartments={setSelectedDepartments}
                selectedTypes={selectedTypes}
                setSelectedTypes={setSelectedTypes}
                selectedBanks={selectedBanks}
                setSelectedBanks={setSelectedBanks}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                bedrooms={bedrooms}
                setBedrooms={setBedrooms}
                bathrooms={bathrooms}
                setBathrooms={setBathrooms}
                resultCount={filteredProperties.length}
                totalCount={properties.length}
                onClearAll={clearAllFilters}
              />
            </div>
          </aside>

          {/* Properties Grid / Map Split View */}
          <div className="flex-1">
            {viewMode === 'map' ? (
              /* Split View with Map */
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Property List */}
                <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
                  <p className="text-sm text-[#9A9A9A] mb-4">
                    Mostrando {filteredProperties.length} de {properties.length} propiedades
                  </p>
                  {filteredProperties.map((property, index) => (
                    <PropertyCard key={property.id} property={property} index={index} compact />
                  ))}
                </div>

                {/* Map */}
                <div className="sticky top-36 h-[calc(100vh-200px)] bg-[#E5E5E5] overflow-hidden">
                  <div className="relative w-full h-full bg-gradient-to-br from-[#FAFAFA] to-[#E5E5E5] flex items-center justify-center">
                    {/* Placeholder Map UI */}
                    <div className="absolute inset-4 border-2 border-dashed border-[#C8102E]/30 flex flex-col items-center justify-center">
                      <Map size={48} className="text-[#C8102E]/50 mb-4" />
                      <p className="text-[#9A9A9A] text-sm text-center px-4">
                        Mapa interactivo de Bolivia<br />
                        con ubicación de propiedades
                      </p>
                      {/* Sample pins */}
                      {filteredProperties.slice(0, 6).map((property, i) => (
                        <motion.div
                          key={property.id}
                          className="absolute"
                          style={{
                            left: `${20 + (i % 3) * 30}%`,
                            top: `${25 + Math.floor(i / 3) * 35}%`,
                          }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="relative group cursor-pointer">
                            <div className="w-8 h-8 bg-[#C8102E] rounded-full flex items-center justify-center shadow-lg">
                              <Home size={14} className="text-white" />
                            </div>
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white shadow-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                              <p className="font-medium text-sm text-[#1A1A1A] truncate">{property.title}</p>
                              <p className="font-mono text-[#C8102E] text-sm">${property.price.toLocaleString()}</p>
                              <p className="text-xs text-[#9A9A9A] flex items-center gap-1 mt-1">
                                <MapPin size={10} />
                                {property.department}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    {/* Zoom Controls */}
                    <div className="absolute bottom-4 right-4 flex flex-col bg-white shadow">
                      <button className="p-2 hover:bg-[#FAFAFA] border-b border-[#E5E5E5]">+</button>
                      <button className="p-2 hover:bg-[#FAFAFA]">−</button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Grid/List View */
              <>
                {/* Results Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-sm text-[#4A4A4A]">
                      <span className="font-mono font-semibold text-[#1A1A1A]">{filteredProperties.length}</span>
                      <span className="text-[#9A9A9A]"> de {properties.length} propiedades</span>
                    </p>
                  </div>
                  {activeFilters.length > 0 && (
                    <p className="text-xs text-[#9A9A9A]">
                      {activeFilters.length} filtro{activeFilters.length !== 1 ? 's' : ''} activo{activeFilters.length !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                
                {filteredProperties.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-24 h-24 bg-[#C8102E]/[0.06] rounded-2xl flex items-center justify-center mx-auto mb-5 rotate-3">
                      <Search size={36} className="text-[#C8102E]/40 -rotate-3" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#1A1A1A] mb-2">
                      Sin resultados
                    </h3>
                    <p className="text-[#9A9A9A] text-sm max-w-xs mx-auto mb-6">
                      No encontramos propiedades con los filtros seleccionados. Prueba ajustar tus criterios de búsqueda.
                    </p>
                    <button
                      onClick={clearAllFilters}
                      className="inline-flex items-center gap-2 bg-[#C8102E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#A00D24] transition-colors"
                    >
                      Limpiar filtros
                    </button>
                  </div>
                ) : (
                  <div className={
                    viewMode === 'list'
                      ? 'space-y-3'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-5'
                  }>
                    {filteredProperties.map((property, index) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        index={index}
                        compact={viewMode === 'list'}
                      />
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {filteredProperties.length > 0 && (
                  <div className="flex items-center justify-center gap-1.5 mt-12 pt-8 border-t border-[#F0F0F0]">
                    {[1, 2, 3].map(num => (
                      <button
                        key={num}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200 ${
                          num === 1
                            ? 'bg-[#1A1A1A] text-white shadow-sm'
                            : 'text-[#4A4A4A] hover:bg-[#F0F0F0]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <span className="w-9 h-9 flex items-center justify-center text-[#BEBEBE] text-sm">···</span>
                    <button className="w-9 h-9 rounded-lg text-sm font-medium text-[#4A4A4A] hover:bg-[#F0F0F0] transition-colors">
                      10
                    </button>
                    <button className="flex items-center gap-1.5 px-4 h-9 rounded-lg text-sm font-medium text-[#4A4A4A] hover:bg-[#F0F0F0] transition-colors ml-2">
                      Siguiente
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <MobileFilterSheet
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        selectedDepartments={selectedDepartments}
        setSelectedDepartments={setSelectedDepartments}
        selectedTypes={selectedTypes}
        setSelectedTypes={setSelectedTypes}
        selectedBanks={selectedBanks}
        setSelectedBanks={setSelectedBanks}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        bedrooms={bedrooms}
        setBedrooms={setBedrooms}
        bathrooms={bathrooms}
        setBathrooms={setBathrooms}
        resultCount={filteredProperties.length}
        totalCount={properties.length}
        onClearAll={clearAllFilters}
      />

      <Footer />
    </main>
  )
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#FAFAFA]">
        <Navigation />
        <div className="h-16 lg:h-20" />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-[#E5E5E5] rounded w-48 mx-auto mb-4" />
            <div className="h-4 bg-[#E5E5E5] rounded w-32 mx-auto" />
          </div>
        </div>
      </main>
    }>
      <PropertiesContent />
    </Suspense>
  )
}
