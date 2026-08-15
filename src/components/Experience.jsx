import { experience } from '../data/content'
import SectionHeading from './SectionHeading'

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading number="03." title="Experience" />
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.org}-${item.period}`}>
              <div className="timeline-header">
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-period">{item.period}</span>
              </div>
              <p className="timeline-org">{item.org}</p>
              <p className="timeline-location">{item.location}</p>
              <ul className="timeline-points">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
