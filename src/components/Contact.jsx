import { personal } from '../data/content'
import SectionHeading from './SectionHeading'

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-inner">
        <SectionHeading number="07." title="Contact" />
        <p className="contact-text">
          Open to opportunities in civil engineering, site operations, and event/program
          leadership. Feel free to reach out.
        </p>
        <div className="contact-links">
          <a className="contact-link" href={`mailto:${personal.email}`}>
            {personal.email}
          </a>
          <a className="contact-link" href={`tel:${personal.phone}`}>
            {personal.phone}
          </a>
          <a
            className="contact-link"
            href={personal.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            {personal.linkedinLabel}
          </a>
        </div>
        <p className="contact-location">{personal.location}</p>
      </div>
    </section>
  )
}

export default Contact
