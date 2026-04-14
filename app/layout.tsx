import type { Metadata } from 'next'
import { DM_Sans, DM_Serif_Display, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const dmSerif = DM_Serif_Display({ 
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BMG — Bienes Adjudicados y Servicios | Bolivia',
  description: 'Plataforma oficial de bienes adjudicados en Bolivia. Encuentra casas, departamentos, terrenos y más a precios por debajo del mercado en los 9 departamentos.',
  keywords: ['bienes adjudicados', 'Bolivia', 'propiedades', 'inmuebles', 'BMG', 'bancos', 'remates'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${dmSerif.variable} ${jetbrainsMono.variable} bg-[#FAFAFA]`}>
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#4A4A4A]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
