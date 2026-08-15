import { personal } from '../data/content'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading number="01." title="About" />
        <p className="about-text">{personal.summary}</p>
      </div>
    </section>
  )
}

export default About
