import { useScrollReveal } from '../hooks/useScrollReveal'
import './Fees.css'

const sessions = [
  {
    name: '40-minute reflective session',
    desc: 'Quick reset or focused clarity',
    price: '₹499',
  },
  {
    name: '60-minute reflective session',
    desc: 'Deep dive and creative recalibration',
    price: '₹699',
  },
]

export default function Fees() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className={`fees-section reveal ${isVisible ? 'active' : ''}`} id="fees" aria-labelledby="fees-heading">
      <div className="layout-container">
        <div className="fees-card">
          <h2 className="section-heading" id="fees-heading">Session Fees</h2>
          <div className="fees-list" role="list">
            {sessions.map(s => (
              <div key={s.name} className="fees-row" role="listitem">
                <div className="fees-info">
                  <p className="fees-session-name">{s.name}</p>
                  <p className="fees-session-desc">{s.desc}</p>
                </div>
                <span className="fees-price" aria-label={`Price: ${s.price}`}>{s.price}</span>
              </div>
            ))}
          </div>
          <p className="fees-note">
            Fees are flat per session. Sliding scale and packages can be discussed if needed.
          </p>
        </div>
      </div>
    </section>
  )
}
