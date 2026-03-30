import { useEffect } from 'react'
import './index.css'
import Header from './components/Header'
import Hero from './components/Hero'
import FocusAreas from './components/FocusAreas'
import About from './components/About'
import Services from './components/Services'
import FAQ from './components/FAQ'
import Fees from './components/Fees'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    script.dataset.calOrigin = 'https://app.cal.com'
    script.dataset.calConfig = JSON.stringify({ origin: 'https://app.cal.com' })
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const scrollToBook = () => {
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToApproach = () => {
    document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header onBookClick={scrollToBook} />
      <main>
        <Hero onBookClick={scrollToBook} onLearnMoreClick={scrollToApproach} />
        <FocusAreas />
        <About />
        <Services />
        <FAQ />
        <Fees />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
