export interface Property {
  id: string
  title: string
  price: number
  location: string
  department: string
  area: number
  bedrooms?: number
  bathrooms?: number
  parking?: number
  type: 'Casa' | 'Departamento' | 'Terreno' | 'Local Comercial' | 'Oficina' | 'Edificio'
  bank: string
  badge?: 'NUEVO' | 'PRECIO REDUCIDO' | 'OPORTUNIDAD'
  image: string
  postedAgo: string
  description?: string
  features?: string[]
  services?: string[]
}

export const properties: Property[] = [
  {
    id: 'casa-condominio-zona-norte',
    title: 'Casa en Condominio — Zona Norte',
    price: 140000,
    location: 'Zona Norte',
    department: 'Santa Cruz',
    area: 150,
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    type: 'Casa',
    bank: 'BNB',
    badge: 'NUEVO',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    postedAgo: '2 semanas',
    description: 'Hermosa casa en condominio cerrado en la exclusiva Zona Norte de Santa Cruz. Cuenta con amplios espacios, jardín privado y todas las comodidades modernas.',
    features: ['Piscina compartida', 'Seguridad 24h', 'Jardín privado', 'Cocina americana'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable', 'Áreas Sociales', 'Seguridad 24h']
  },
  {
    id: 'condominio-mare-equipetrol',
    title: 'Condominio MARE — Equipetrol',
    price: 270000,
    location: 'Equipetrol',
    department: 'Santa Cruz',
    area: 143,
    bedrooms: 2,
    bathrooms: 3,
    parking: 1,
    type: 'Departamento',
    bank: 'BISA',
    badge: 'OPORTUNIDAD',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    postedAgo: '5 meses',
    description: 'Departamento a estrenar ubicado en el prestigioso Condominio MARE, sobre el 3er Anillo Externo en la zona de Equipetrol, Santa Cruz de la Sierra. El inmueble cuenta con 143.56 m² de superficie, distribuidos en 2 dormitorios en suite, 3 baños, cocina con mueblería tipo americana, cuarto de lavandería, churrasquera en el balcón y amplia terraza. Incluye equipamiento extra: heladera de 2 cuerpos, horno, microondas y aires acondicionados. Cuenta con parqueo y baulera asignados.',
    features: ['A estrenar', 'Churrasquera', 'Balcón', 'Baulera', 'Aires acondicionados'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable', 'Áreas Sociales', 'Seguridad 24h']
  },
  {
    id: 'terreno-guayaramerin',
    title: 'Terreno Guayaramerín',
    price: 21400,
    location: 'Guayaramerín',
    department: 'Beni',
    area: 1040,
    type: 'Terreno',
    bank: 'BNB',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    postedAgo: '3 meses',
    description: 'Amplio terreno en Guayaramerín, ideal para desarrollo residencial o comercial. Ubicación estratégica con acceso a servicios básicos.',
    features: ['Esquinero', 'Documentación al día', 'Acceso pavimentado'],
    services: ['Alumbrado Público', 'Agua Potable']
  },
  {
    id: 'departamento-achumani',
    title: 'Departamento Achumani',
    price: 125000,
    location: 'Achumani',
    department: 'La Paz',
    area: 150,
    bedrooms: 3,
    bathrooms: 2,
    parking: 1,
    type: 'Departamento',
    bank: 'BCP',
    badge: 'PRECIO REDUCIDO',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    postedAgo: '1 mes',
    description: 'Departamento en la zona residencial de Achumani, La Paz. Vista panorámica a la ciudad y acabados de primera calidad.',
    features: ['Vista panorámica', 'Calefacción central', 'Ascensor'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable']
  },
  {
    id: 'casa-villa-san-sebastian',
    title: 'Casa Villa San Sebastián',
    price: 50000,
    location: 'Cobija',
    department: 'Pando',
    area: 198,
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    type: 'Casa',
    bank: 'BISA',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80',
    postedAgo: '4 meses',
    description: 'Casa en Villa San Sebastián, Cobija. Ideal para familia, con amplio patio y posibilidad de ampliación.',
    features: ['Patio amplio', 'Posibilidad de ampliación'],
    services: ['Alumbrado Público', 'Agua Potable']
  },
  {
    id: 'edificio-santa-maria-ii',
    title: 'Edificio Santa María II',
    price: 890000,
    location: 'Centro',
    department: 'Tarija',
    area: 600,
    type: 'Edificio',
    bank: 'BISA',
    badge: 'OPORTUNIDAD',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    postedAgo: '6 meses',
    description: 'Edificio comercial en el centro de Tarija. Excelente inversión con múltiples locales comerciales y oficinas.',
    features: ['Múltiples locales', 'Ascensor', 'Estacionamiento'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable', 'Seguridad 24h']
  },
  {
    id: 'condominio-punta-del-este',
    title: 'Condominio Punta del Este',
    price: 145000,
    location: 'Equipetrol',
    department: 'Santa Cruz',
    area: 112,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    type: 'Departamento',
    bank: 'BNB',
    badge: 'NUEVO',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    postedAgo: '1 semana',
    description: 'Moderno departamento en el exclusivo Condominio Punta del Este. Acabados de lujo y vista a la piscina.',
    features: ['Piscina', 'Gimnasio', 'Salón de eventos'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable', 'Áreas Sociales', 'Seguridad 24h']
  },
  {
    id: 'terreno-akualand',
    title: 'Terreno Urbanización Akualand',
    price: 11500,
    location: 'Warnes',
    department: 'Santa Cruz',
    area: 307,
    type: 'Terreno',
    bank: 'BISA',
    image: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80',
    postedAgo: '2 meses',
    description: 'Terreno en la urbanización Akualand, cerca del parque acuático. Ideal para construcción de vivienda unifamiliar.',
    features: ['Urbanización cerrada', 'Cerca de servicios'],
    services: ['Alumbrado Público', 'Agua Potable']
  },
  {
    id: 'oficina-zona-sur',
    title: 'Oficina Zona Sur',
    price: 85000,
    location: 'Zona Sur',
    department: 'La Paz',
    area: 80,
    bathrooms: 1,
    type: 'Oficina',
    bank: 'Banco Unión',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    postedAgo: '3 meses',
    description: 'Oficina en edificio corporativo de la Zona Sur de La Paz. Ideal para profesionales y empresas.',
    features: ['Recepción compartida', 'Sala de reuniones'],
    services: ['Ascensor', 'Seguridad 24h', 'Estacionamiento']
  },
  {
    id: 'local-comercial-cochabamba',
    title: 'Local Comercial América',
    price: 165000,
    location: 'Av. América',
    department: 'Cochabamba',
    area: 120,
    bathrooms: 2,
    type: 'Local Comercial',
    bank: 'BNB',
    badge: 'OPORTUNIDAD',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    postedAgo: '2 meses',
    description: 'Local comercial en la concurrida Avenida América de Cochabamba. Alto flujo peatonal y vehicular.',
    features: ['Esquinero', 'Vitrina amplia', 'Depósito'],
    services: ['Alumbrado Público', 'Alcantarillado', 'Agua Potable']
  },
  {
    id: 'casa-tarija-centro',
    title: 'Casa Colonial Centro',
    price: 180000,
    location: 'Centro Histórico',
    department: 'Tarija',
    area: 250,
    bedrooms: 4,
    bathrooms: 2,
    parking: 1,
    type: 'Casa',
    bank: 'BISA',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    postedAgo: '4 meses',
    description: 'Hermosa casa colonial en el centro histórico de Tarija. Arquitectura tradicional con comodidades modernas.',
    features: ['Patio central', 'Techos altos', 'Bodega de vinos'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable']
  },
  {
    id: 'departamento-sucre',
    title: 'Departamento La Recoleta',
    price: 95000,
    location: 'La Recoleta',
    department: 'Chuquisaca',
    area: 90,
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    type: 'Departamento',
    bank: 'BCP',
    badge: 'NUEVO',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    postedAgo: '3 semanas',
    description: 'Acogedor departamento en el barrio La Recoleta de Sucre. Vista a la ciudad blanca.',
    features: ['Vista panorámica', 'Balcón', 'Depósito'],
    services: ['Gas Domiciliario', 'Alumbrado Público', 'Alcantarillado', 'Agua Potable']
  }
]

export const departments = [
  { name: 'Santa Cruz', count: 45, priceRange: { min: 11500, max: 270000 } },
  { name: 'La Paz', count: 28, priceRange: { min: 85000, max: 350000 } },
  { name: 'Cochabamba', count: 18, priceRange: { min: 45000, max: 280000 } },
  { name: 'Tarija', count: 8, priceRange: { min: 50000, max: 890000 } },
  { name: 'Chuquisaca', count: 5, priceRange: { min: 35000, max: 180000 } },
  { name: 'Oruro', count: 3, priceRange: { min: 25000, max: 120000 } },
  { name: 'Potosí', count: 2, priceRange: { min: 20000, max: 95000 } },
  { name: 'Beni', count: 3, priceRange: { min: 16700, max: 85000 } },
  { name: 'Pando', count: 2, priceRange: { min: 30000, max: 75000 } },
]

export const propertyTypes = [
  { name: 'Casa', count: 60, icon: 'home' },
  { name: 'Departamento', count: 24, icon: 'building' },
  { name: 'Terreno', count: 14, icon: 'land' },
  { name: 'Oficina', count: 8, icon: 'briefcase' },
  { name: 'Local Comercial', count: 2, icon: 'store' },
]

export const banks = ['BNB', 'BISA', 'BCP', 'Banco Unión']

export const executives = [
  { name: 'Carlos Mendoza', department: 'Santa Cruz', phone: '78019663', properties: 45, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'María López', department: 'La Paz', phone: '71234567', properties: 28, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'José Fernández', department: 'Cochabamba', phone: '72345678', properties: 18, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Ana Gutiérrez', department: 'Tarija', phone: '73456789', properties: 8, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { name: 'Pedro Vargas', department: 'Chuquisaca', phone: '74567890', properties: 5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: 'Laura Quispe', department: 'Oruro', phone: '75678901', properties: 3, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80' },
  { name: 'Roberto Chávez', department: 'Potosí', phone: '76789012', properties: 2, image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&q=80' },
  { name: 'Carmen Rojas', department: 'Beni', phone: '77890123', properties: 3, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  { name: 'David Corona', department: 'Pando', phone: '78901234', properties: 2, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80' },
]

export const stats = [
  { value: 110, label: 'Propiedades Disponibles', suffix: '+' },
  { value: 8, label: 'Bancos Aliados', suffix: '' },
  { value: 9, label: 'Departamentos con Cobertura', suffix: '' },
  { value: 13, label: 'Años de Experiencia', suffix: '+' },
]
