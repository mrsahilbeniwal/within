import './FloatingCTA.css'

interface FloatingCTAProps {
  onClick: () => void
}

export default function FloatingCTA({ onClick }: FloatingCTAProps) {
  return (
    <div className="floating-cta-wrapper" aria-hidden="false">
      <button className="btn btn-primary floating-cta-btn" onClick={onClick}>
        Book a session
      </button>
    </div>
  )
}
