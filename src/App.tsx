import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Manifesto from './components/Manifesto'
import ConsultationBooking from './components/ConsultationBooking'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Manifesto />
        <ConsultationBooking />
      </main>
      <Footer />
    </div>
  )
}

export default App
