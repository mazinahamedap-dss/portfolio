import { certifications } from '../data/content'
import SectionHeading from './SectionHeading'

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading number="06." title="Certifications" />
        <div className="cert-list">
          {certifications.map((cert) => (
            <div className="cert-item" key={cert.name}>
              <div>
                <p className="cert-name">{cert.name}</p>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
              {cert.note && <span className="cert-note">{cert.note}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
