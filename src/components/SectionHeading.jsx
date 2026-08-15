function SectionHeading({ number, title }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2 className="section-title">{title}</h2>
      <span className="section-line" aria-hidden="true" />
    </div>
  )
}

export default SectionHeading
