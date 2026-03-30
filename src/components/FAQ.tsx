import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './FAQ.css'

const faqs = [
  {
    q: 'Is this therapy?',
    a: 'No. The Scene Within is not a clinical service. These are structured, reflective conversations — not therapy, diagnosis, or treatment. If you are in crisis or need clinical support, please reach out to a licensed mental health professional.',
  },
  {
    q: 'Who is this best for?',
    a: 'This is best for creatives — models, actors, musicians, filmmakers, writers, directors, producers — who want to better understand their inner world in relation to their work. Especially those navigating identity shifts, performance pressure, or visibility concerns.',
  },
  {
    q: 'How do I prepare?',
    a: 'You don\'t need to prepare anything specific. Come as you are. It helps to think briefly about what feels most pressing right now — a creative block, a career shift, a relationship with your audience — but even just showing up is enough.',
  },
  {
    q: 'Do you offer packages?',
    a: 'Yes, packages and sliding scale options can be discussed depending on your situation. Reach out directly when booking and we\'ll find something that works.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  const { ref, isVisible } = useScrollReveal()

  const toggle = (i: number) => setOpen(open === i ? null : i)

  return (
    <section ref={ref} className={`faq-section reveal ${isVisible ? 'active' : ''}`} id="faq" aria-labelledby="faq-heading">
      <div className="layout-container">
        <h2 className="section-heading" id="faq-heading">FAQ</h2>
        <dl className="faq-list">
          {faqs.map((item, i) => (
            <div key={i} className={`faq-item${open === i ? ' faq-item--open' : ''}`}>
              <dt>
                <button
                  className="faq-question"
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">{open === i ? '−' : '+'}</span>
                </button>
              </dt>
              <dd
                id={`faq-answer-${i}`}
                className="faq-answer"
                role="region"
                aria-labelledby={`faq-question-${i}`}
                hidden={open !== i}
              >
                <p>{item.a}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
