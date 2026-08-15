import { education } from '../data/content'
import SectionHeading from './SectionHeading'

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading number="04." title="Education" />
        <div className="education-list">
          {education.map((item) => (
            <div className="education-item" key={item.degree}>
              <div className="education-main">
                <p className="degree">{item.degree}</p>
                <p className="institution">{item.institution}</p>
                {item.board && <p className="board">{item.board}</p>}
              </div>
              <span className="education-period">{item.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
