import { useScrollReveal } from '../hooks/useScrollReveal'
import './Services.css'

const bullets = [
  'patterns in how you think, feel, and respond',
  'your relationship with your work and identity',
  'the emotions that come up when you create (or avoid creating)',
  'underlying fears, pressure, or expectations',
  'the gap between who you are and who you feel you need to be',
]

const approachCards = [
  {
    id: 'who',
    title: "Who it's for",
    body: "Creatives in the entertainment space who want a reflective partner — not a clinician — to navigate identity, pressure, and performance.",
    list: ['Models, actors, musicians, filmmakers', 'Creators, writers, directors, producers', 'Anyone building a public-facing creative life'],
  },
  {
    id: 'how',
    title: 'How I work',
    body: 'Sessions are collaborative, gentle, and practical. We slow down the noise, map the moments that feel stuck, and design small shifts that create momentum.',
    list: ['Reflective listening and structured prompts', 'Values and identity mapping', 'Creative rhythm and performance readiness'],
  },
  {
    id: 'not',
    title: 'What it is not',
    body: 'The Scene Within does not provide clinical therapy, diagnosis, or crisis care. If you are seeking medical or psychiatric help, please consult a licensed professional.',
    list: [],
  },
]

export default function Services() {
  const servicesReveal = useScrollReveal()
  const approachReveal = useScrollReveal(0.15)

  return (
    <>
      <section ref={servicesReveal.ref} className={`services-section reveal ${servicesReveal.isVisible ? 'active' : ''}`} id="services" aria-labelledby="services-heading">
        <div className="layout-container">
          <div className="services-card">
            <h2 className="section-heading" id="services-heading">Services</h2>
            <p className="services-intro">
              These are not therapy sessions. They are structured, reflective conversations designed
              for creatives who want to better understand their inner world — especially in relation
              to their work.
            </p>
            <p className="services-subtitle">In a session, we explore:</p>
            <ul className="services-list" aria-label="Session exploration areas">
              {bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
            <p className="services-note"><strong>This isn't advice-driven.</strong></p>
            <p className="services-note">
              It's about helping you see what's actually happening beneath the surface.
            </p>
          </div>
        </div>
      </section>

      <section ref={approachReveal.ref} className={`approach-section reveal ${approachReveal.isVisible ? 'active' : ''}`} id="approach" aria-labelledby="approach-heading">
        <div className="layout-container">
          <h2 className="visually-hidden" id="approach-heading">Approach</h2>
          <div className="approach-grid" role="list">
            {approachCards.map(card => (
              <div key={card.id} className="approach-card" role="listitem" id={`approach-${card.id}`}>
                <h3 className="approach-card-title">{card.title}</h3>
                <p className="approach-card-body">{card.body}</p>
                {card.list.length > 0 && (
                  <ul className="approach-card-list">
                    {card.list.map(item => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
