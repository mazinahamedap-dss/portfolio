import { events } from '../data/content'
import SectionHeading from './SectionHeading'

function Events() {
  return (
    <section id="events" className="section">
      <div className="container">
        <SectionHeading number="05." title="Events & Conferences" />
        <div className="events-grid">
          {events.map((event) => (
            <div className="event-card" key={event.name}>
              <p className="event-name">{event.name}</p>
              <p className="event-role">{event.role}</p>
              <p className="event-place">{event.place}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
