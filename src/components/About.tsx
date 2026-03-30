import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className={`about-section reveal ${isVisible ? 'active' : ''}`} id="about" aria-labelledby="about-heading">
      <div className="layout-container">
        <h2 className="section-heading" id="about-heading">About</h2>
        <div className="about-body">
          <p>For a lot of creatives, the hardest part isn't creating.</p>
          <p>
            It's existing outside of it. You start tying your worth to how your work is received.
            You feel pressure to constantly show up, perform, prove something. And slowly, the line
            between who you are and what you do starts to blur.
          </p>
          <p>
            This is a space for creatives who want to understand themselves beyond their work. Not
            through surface-level advice, but by exploring the patterns, emotions, and identity
            beneath it.
          </p>
          <p>
            With a background in psychology and a deep interest in the inner lives of creatives,
            I focus on how identity, performance, and emotional experience intersect.
          </p>
          <p>
            Because at some point, the question isn't just what you're creating. It's who you are
            when you're not.
          </p>
        </div>
      </div>
    </section>
  )
}
