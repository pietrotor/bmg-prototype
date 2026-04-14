'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, ChevronDown, ChevronRight, Grid3X3, List, Map, 
  SlidersHorizontal, MapPin, Home
} from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PropertyCard } from '@/components/property-card'
import { properties, departments, propertyTypes, banks } from '@/lib/data'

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

  const toggleArrayFilter = (
    array: string[],
    setArray: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    if (array.includes(value)) {
      setArray(array.filter(v => v !== value))
    } else {
      setArray([...array, value])
    }
  }

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navigation />

      {/* Spacer for fixed nav */}
      <div className="h-16 lg:h-20" />

      {/* Sticky Filter Bar */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white border-b border-[#E5E5E5] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 gap-4">
            {/* Breadcrumb */}
            <nav className="hidden sm:flex items-center gap-2 text-sm text-[#9A9A9A]">
              <Link href="/" className="hover:text-[#C8102E] transition-colors">Inicio</Link>
              <ChevronRight size={14} />
              <span className="text-[#1A1A1A]">Propiedades</span>
              {selectedDepartments.length === 1 && (
                <>
                  <ChevronRight size={14} />
                  <span className="text-[#1A1A1A]">{selectedDepartments[0]}</span>
                </>
              )}
            </nav>

            {/* Filter Toggle for Mobile */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex sm:hidden items-center gap-2 text-[#1A1A1A] font-medium"
            >
              <SlidersHorizontal size={18} />
              Filtros
            </button>

            {/* Active Filters */}
            <div className="hidden sm:flex items-center gap-2 flex-1 overflow-x-auto mx-4">
              <AnimatePresence>
                {activeFilters.map(filter => (
                  <motion.button
                    key={`${filter.type}-${filter.value}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => removeFilter(filter.type, filter.value)}
                    className="flex items-center gap-1.5 bg-[#FAFAFA] border border-[#E5E5E5] px-3 py-1.5 text-sm text-[#4A4A4A] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors whitespace-nowrap"
                  >
                    {filter.value}
                    <X size={14} />
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>

            {/* Sort & View Controls */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent border border-[#E5E5E5] px-3 py-1.5 pr-8 text-sm text-[#4A4A4A] cursor-pointer focus:outline-none focus:border-[#C8102E]"
                >
                  <option value="recent">Más recientes</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                  <option value="area">Mayor superficie</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9A9A9A] pointer-events-none" />
              </div>

              <div className="hidden sm:flex border border-[#E5E5E5]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-[#1A1A1A] text-white' : 'text-[#9A9A9A] hover:text-[#1A1A1A]'}`}
                  aria-label="Vista de cuadrícula"
                >
                  <Grid3X3 size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-[#1A1A1A] text-white' : 'text-[#9A9A9A] hover:text-[#1A1A1A]'}`}
                  aria-label="Vista de lista"
                >
                  <List size={18} />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-2 ${viewMode === 'map' ? 'bg-[#1A1A1A] text-white' : 'text-[#9A9A9A] hover:text-[#1A1A1A]'}`}
                  aria-label="Vista de mapa"
                >
                  <Map size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-36 bg-white border border-[#E5E5E5] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-[#1A1A1A]">Filtros</h2>
                {activeFilters.length > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-[#C8102E] text-sm hover:underline"
                  >
                    Limpiar todo
                  </button>
                )}
              </div>

              {/* Department Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-[#1A1A1A] mb-3">Departamento</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {departments.map(dept => (
                    <label key={dept.name} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedDepartments.includes(dept.name)}
                        onChange={() => toggleArrayFilter(selectedDepartments, setSelectedDepartments, dept.name)}
                        className="w-4 h-4 accent-[#C8102E]"
                      />
                      <span className="text-sm text-[#4A4A4A] group-hover:text-[#1A1A1A]">
                        {dept.name}
                      </span>
                      <span className="text-xs text-[#9A9A9A] ml-auto">({dept.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-[#1A1A1A] mb-3">Tipo de Inmueble</h3>
                <div className="space-y-2">
                  {propertyTypes.map(type => (
                    <label key={type.name} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type.name)}
                        onChange={() => toggleArrayFilter(selectedTypes, setSelectedTypes, type.name)}
                        className="w-4 h-4 accent-[#C8102E]"
                      />
                      <span className="text-sm text-[#4A4A4A] group-hover:text-[#1A1A1A]">
                        {type.name}
                      </span>
                      <span className="text-xs text-[#9A9A9A] ml-auto">({type.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-[#1A1A1A] mb-3">Rango de Precio (USD)</h3>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Mín"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                    className="w-full border border-[#E5E5E5] px-3 py-2 text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                  <input
                    type="number"
                    placeholder="Máx"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                    className="w-full border border-[#E5E5E5] px-3 py-2 text-sm focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>

              {/* Bedrooms */}
              <div className="mb-6">
                <h3 className="font-medium text-[#1A1A1A] mb-3">Dormitorios</h3>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => setBedrooms(bedrooms === num ? null : num)}
                      className={`flex-1 py-2 text-sm border transition-colors ${
                        bedrooms === num
                          ? 'bg-[#C8102E] text-white border-[#C8102E]'
                          : 'border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]'
                      }`}
                    >
                      {num}{num === 5 ? '+' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bathrooms */}
              <div className="mb-6">
                <h3 className="font-medium text-[#1A1A1A] mb-3">Baños</h3>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map(num => (
                    <button
                      key={num}
                      onClick={() => setBathrooms(bathrooms === num ? null : num)}
                      className={`flex-1 py-2 text-sm border transition-colors ${
                        bathrooms === num
                          ? 'bg-[#C8102E] text-white border-[#C8102E]'
                          : 'border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]'
                      }`}
                    >
                      {num}{num === 4 ? '+' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bank Filter */}
              <div>
                <h3 className="font-medium text-[#1A1A1A] mb-3">Banco de Origen</h3>
                <div className="space-y-2">
                  {banks.map(bank => (
                    <label key={bank} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBanks.includes(bank)}
                        onChange={() => toggleArrayFilter(selectedBanks, setSelectedBanks, bank)}
                        className="w-4 h-4 accent-[#C8102E]"
                      />
                      <span className="text-sm text-[#4A4A4A] group-hover:text-[#1A1A1A]">
                        {bank}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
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
                <p className="text-sm text-[#9A9A9A] mb-6">
                  Mostrando {filteredProperties.length} de {properties.length} propiedades
                </p>
                
                {filteredProperties.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-[#FAFAFA] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Home size={32} className="text-[#9A9A9A]" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#1A1A1A] mb-2">
                      No se encontraron propiedades
                    </h3>
                    <p className="text-[#9A9A9A] mb-6">
                      Intenta ajustar los filtros para ver más resultados
                    </p>
                    <button
                      onClick={clearAllFilters}
                      className="text-[#C8102E] font-medium hover:underline"
                    >
                      Limpiar todos los filtros
                    </button>
                  </div>
                ) : (
                  <div className={
                    viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-6'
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
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button className="px-4 py-2 bg-[#C8102E] text-white font-medium">1</button>
                    <button className="px-4 py-2 border border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]">2</button>
                    <button className="px-4 py-2 border border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]">3</button>
                    <span className="px-2 text-[#9A9A9A]">...</span>
                    <button className="px-4 py-2 border border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E]">10</button>
                    <button className="px-4 py-2 border border-[#E5E5E5] text-[#4A4A4A] hover:border-[#C8102E] flex items-center gap-1">
                      Siguiente <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setShowFilters(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-50 lg:hidden max-h-[80vh] overflow-y-auto rounded-t-2xl"
            >
              <div className="sticky top-0 bg-white border-b border-[#E5E5E5] px-4 py-4 flex items-center justify-between">
                <h2 className="font-semibold text-lg text-[#1A1A1A]">Filtros</h2>
                <button onClick={() => setShowFilters(false)}>
                  <X size={24} className="text-[#9A9A9A]" />
                </button>
              </div>
              
              <div className="p-4 space-y-6">
                {/* Mobile Department Filter */}
                <div>
                  <h3 className="font-medium text-[#1A1A1A] mb-3">Departamento</h3>
                  <div className="flex flex-wrap gap-2">
                    {departments.map(dept => (
                      <button
                        key={dept.name}
                        onClick={() => toggleArrayFilter(selectedDepartments, setSelectedDepartments, dept.name)}
                        className={`px-3 py-1.5 text-sm border transition-colors ${
                          selectedDepartments.includes(dept.name)
                            ? 'bg-[#C8102E] text-white border-[#C8102E]'
                            : 'border-[#E5E5E5] text-[#4A4A4A]'
                        }`}
                      >
                        {dept.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Type Filter */}
                <div>
                  <h3 className="font-medium text-[#1A1A1A] mb-3">Tipo</h3>
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map(type => (
                      <button
                        key={type.name}
                        onClick={() => toggleArrayFilter(selectedTypes, setSelectedTypes, type.name)}
                        className={`px-3 py-1.5 text-sm border transition-colors ${
                          selectedTypes.includes(type.name)
                            ? 'bg-[#C8102E] text-white border-[#C8102E]'
                            : 'border-[#E5E5E5] text-[#4A4A4A]'
                        }`}
                      >
                        {type.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full bg-[#C8102E] text-white py-3 font-medium"
                >
                  Aplicar Filtros ({filteredProperties.length} resultados)
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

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
