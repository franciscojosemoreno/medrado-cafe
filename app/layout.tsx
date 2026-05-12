import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans, Syne } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Medrado Café | Specialty Coffee · Buenos Aires',
  description:
    'Specialty coffee, pastelería artesanal y comida de autor. Dos locales en Buenos Aires — Caballito y Cañitas. Tomate tu tiempo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${jakarta.variable} ${syne.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
