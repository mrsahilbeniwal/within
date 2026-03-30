import { useScrollReveal } from '../hooks/useScrollReveal'
import './FocusAreas.css'

const focuses = [
  'Identity consultation',
  'Creative blocks',
  'Performance anxiety',
  'On-set pressure',
  'Visibility fatigue',
  'Boundary clarity',
]

export default function FocusAreas() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className={`focus-section reveal ${isVisible ? 'active' : ''}`} id="focus" aria-labelledby="focus-heading">
      <div className="layout-container">
        <h2 className="section-heading" id="focus-heading">Focus Areas</h2>
        <div className="focus-tags" role="list" aria-label="Areas of focus">
          {focuses.map(area => (
            <span key={area} className="focus-tag" role="listitem">{area}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
