import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/Hero/Hero'
import About from '@/components/About/About'
import VisionMission from '@/components/VisionMission/VisionMission'
import CoreValues from '@/components/CoreValues/CoreValues'
import Services from '@/components/Services/Services'
import MarketStats from '@/components/MarketStats/MarketStats'
import CompetitiveAdvantage from '@/components/CompetitiveAdvantage/CompetitiveAdvantage'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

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
        <MarketStats />
        <CompetitiveAdvantage />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
