import { useEffect } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Cal, { getCalApi } from '@calcom/embed-react'
import './Booking.css'

export default function Booking() {
  useEffect(() => {
    // Initialise Cal.com embed and apply theme tokens
    ;(async () => {
      const cal = await getCalApi({ namespace: 'consultation-non-therapy' })
      cal('ui', {
        theme: 'light',
        hideEventTypeDetails: false,
        layout: 'month_view',
        styles: {
          branding: {
            brandColor: '#7B3FE4',
          },
        },
      })
    })()
  }, [])

  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className={`booking-section reveal ${isVisible ? 'active' : ''}`} id="book" aria-labelledby="booking-heading">
      <div className="layout-container">
        <h2 className="section-heading" id="booking-heading">Book a Session</h2>
        <p className="booking-intro">
          Share a little about your current creative season, and we'll find a time that works.
        </p>

        <div className="booking-embed-wrapper" aria-label="Booking calendar">
          <Cal
            namespace="consultation-non-therapy"
            calLink="sahil-beniwal/consultation-non-therapy"
            style={{ width: '100%', height: '100%', overflow: 'scroll' }}
            config={{
              layout: 'month_view',
            }}
          />
        </div>

        <p className="booking-disclaimer" role="note">
          By booking, you acknowledge this is a non-clinical reflective service.
        </p>
      </div>
    </section>
  )
}
