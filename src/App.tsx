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
import FloatingCTA from './components/FloatingCTA'

export default function App() {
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
      <FloatingCTA onClick={scrollToBook} />
    </>
  )
}
