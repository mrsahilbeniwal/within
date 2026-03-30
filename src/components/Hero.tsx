import './Hero.css'

interface HeroProps {
  onBookClick?: () => void
  onLearnMoreClick?: () => void
}

export default function Hero({ onBookClick, onLearnMoreClick }: HeroProps) {
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-headline">
      <div className="layout-container hero-inner">

        {/* Pre-title kicker */}
        <p className="hero-kicker" aria-label="Section tagline">
          A Quiet Room Inside a Loud Industry
        </p>

        {/* Main headline */}
        <h1 className="hero-headline" id="hero-headline">
          Reflective sessions for artists who want to hear themselves again.
        </h1>

        {/* Subheadline */}
        <p className="hero-subhead">
          The Scene Within is a private, grounded space for models, actors, musicians, filmmakers,
          and creatives to explore identity, creative blocks, performance anxiety, and the emotional
          weight of visibility.
        </p>

        {/* Availability pill */}
        <div className="hero-availability" role="status" aria-live="polite">
          <div className="availability-pill">
            <span className="availability-dot" aria-hidden="true"></span>
            <span>Next availability: 3 slots this week · Replies within 24 hours</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="hero-actions" role="group" aria-label="Booking actions">
          <a
            href="#book"
            className="btn btn-primary"
            id="hero-book-btn"
            onClick={onBookClick}
          >
            Book a session
          </a>
          <a
            href="#approach"
            className="btn btn-secondary"
            id="hero-learn-btn"
            onClick={onLearnMoreClick}
          >
            How I work
          </a>
        </div>

        {/* Disclaimer */}
        <p className="hero-disclaimer">
          Non-clinical. No diagnosis. Not a substitute for therapy or emergency care.
        </p>

      </div>
    </section>
  )
}
