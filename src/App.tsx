import './index.css'
import Header from './components/Header'
import Hero from './components/Hero'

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
        {/* Sections to be built in Phase 3 & 4 */}
      </main>
    </>
  )
}
