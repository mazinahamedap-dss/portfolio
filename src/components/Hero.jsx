import { personal } from '../data/content'

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="hero-eyebrow">Hi, my name is</p>
        <h1 className="hero-name">{personal.name}</h1>
        <h2 className="hero-role">{personal.role}</h2>
        <p className="hero-subrole">{personal.subrole}</p>

        <p className="hero-summary">{personal.summary}</p>

        <div className="hero-meta">
          <span>{personal.location}</span>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
          <a href={`tel:${personal.phone}`}>{personal.phone}</a>
        </div>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#experience">
            View Experience
          </a>
          <a className="btn btn-secondary" href="#contact">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
