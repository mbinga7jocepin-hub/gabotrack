// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TrustedBy from '@/components/TrustedBy'
import StatsSection from '@/components/StatsSection'
import ServicesSection from '@/components/ServicesSection'
import Testimonialssection from '@/components/Testimonialssection'
import CTADevis from '@/components/CTADevis'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Geotech Services',
  description: 'Solutions de géolocalisation et sécurité électronique au Gabon.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      {/* L'ajout de suppressHydrationWarning règle le problème des extensions Chrome */}
      <body className={inter.className} suppressHydrationWarning={true}>
        <Navbar />
        <main>{children}</main>
        <TrustedBy />
        <StatsSection />
        <ServicesSection />
        <Testimonialssection />
        <CTADevis />
        <Footer />
      </body>
    </html>
  )
}