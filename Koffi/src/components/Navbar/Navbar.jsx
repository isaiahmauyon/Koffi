import logo from '../../images/logo.svg'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <a href="#" className="nav-logo" aria-label="Koffi home">
        <img src={logo} className="nav-logo-icon" alt="" />
      </a>
      <button type="button" className="nav-btn">Explore Blends</button>
    </nav>
  )
}
