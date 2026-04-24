import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function Footer() {
  const quickLinks = [
    { href: '/propiedades', label: 'Todas las Propiedades' },
    { href: '/propiedades?type=Casa', label: 'Casas' },
    { href: '/propiedades?type=Departamento', label: 'Departamentos' },
    { href: '/propiedades?type=Terreno', label: 'Terrenos' },
    { href: '/#como-funciona', label: 'Cómo Funciona' },
  ]

  const departments = [
    'Santa Cruz', 'La Paz', 'Cochabamba', 'Tarija', 
    'Chuquisaca', 'Oruro', 'Potosí', 'Beni', 'Pando'
  ]

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/bmg-logo-bienes.png"
                alt="BMG — Activos y Bienes Adjudicados"
                width={180}
                height={126}
                className="h-14 w-auto brightness-110"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Con más de 13 años de experiencia en el sector bancario boliviano, 
              BMG es la plataforma líder en gestión y venta de bienes adjudicados 
              en los 9 departamentos de Bolivia.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C8102E] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C8102E] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/59178019663"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-semibold text-base mb-4">Departamentos</h3>
            <ul className="space-y-3">
              {departments.slice(0, 6).map((dept) => (
                <li key={dept}>
                  <Link
                    href={`/propiedades?department=${encodeURIComponent(dept)}`}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-base mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#C8102E] mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  Av. San Martín #456, Edificio Torres del Sol, Piso 8<br />
                  Santa Cruz de la Sierra, Bolivia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#C8102E] flex-shrink-0" />
                <a href="tel:+59178019663" className="text-white/60 hover:text-white text-sm transition-colors">
                  +591 78019663
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#C8102E] flex-shrink-0" />
                <a href="mailto:info@bmgbolivia.com" className="text-white/60 hover:text-white text-sm transition-colors">
                  info@bmgbolivia.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              &copy; 2026 BMG Group — Bienes Adjudicados y Servicios. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                Términos de Uso
              </Link>
              <Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
