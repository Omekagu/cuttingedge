import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/Hero/Hero'
import About from '@/components/About/About'
import VisionMission from '@/components/VisionMission/VisionMission'
import CoreValues from '@/components/CoreValues/CoreValues'
import Services from '@/components/Services/Services'
import ProjectFramework from '@/components/ProjectFramework/ProjectFramework'
import MarketStats from '@/components/MarketStats/MarketStats'
import CompetitiveAdvantage from '@/components/CompetitiveAdvantage/CompetitiveAdvantage'
import Leadership from '@/components/Leadership/Leadership'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Hotel Consulting & Asset Management in Nigeria',
    description:
      'CEPSL helps hotel owners, investors and developers in Nigeria improve hotel performance through asset management, development, operations and project advisory.',
    path: '/'
  }),
  title: {
    absolute: 'Hotel Consulting & Asset Management in Nigeria | CEPSL'
  }
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <CoreValues />
        <Services />
        <ProjectFramework />
        <MarketStats />
        <CompetitiveAdvantage />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
