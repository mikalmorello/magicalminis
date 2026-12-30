import { Link } from 'react-router-dom'
import './footer-section.scss'

function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="site-footer__sand" aria-hidden="true" />
      <div className="site-footer__inner">
        <Link to="/" className="site-footer__logo" aria-label="Magical Minis home">
          <span className="site-footer__logo-magical">Magical</span>{' '}
          <span className="site-footer__logo-minis">Minis</span>
        </Link>
        <nav className="site-footer__nav" aria-label="Footer">
          <Link to="/products">all products</Link>
          <Link to="/designers">design team</Link>
          <Link to="/about">about</Link>
          <Link to="/contact">contact</Link>
        </nav>
        <p className="site-footer__text">© Magical Minis</p>
      </div>
    </footer>
  )
}

export default FooterSection
