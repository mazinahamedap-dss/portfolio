import { personal } from '../data/content'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>
        © {year} {personal.name}
      </p>
    </footer>
  )
}

export default Footer
