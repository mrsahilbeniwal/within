import './Booking.css'

export default function Booking() {
  return (
    <section className="booking-section" id="book" aria-labelledby="booking-heading">
      <div className="layout-container">
        <h2 className="section-heading" id="booking-heading">Book a Session</h2>
        <p className="booking-intro">
          Share a little about your current creative season, and we'll find a time that works.
        </p>

        {/* Cal.com embed — inline widget */}
        <div
          className="booking-embed-wrapper"
          aria-label="Booking calendar"
        >
          {/* Cal.com inline embed */}
          <div
            id="cal-booking-embed"
            data-cal-link="thescenewithin/session"
            data-cal-namespace="session"
            data-cal-config='{"layout":"month_view"}'
            style={{ width: '100%', height: '600px', overflow: 'hidden' }}
          />
        </div>

        <p className="booking-disclaimer" role="note">
          By booking, you acknowledge this is a non-clinical reflective service.
        </p>
      </div>
    </section>
  )
}
