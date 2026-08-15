import { skills } from '../data/content'
import SectionHeading from './SectionHeading'

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading number="02." title="Skills" />
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.category}>
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
