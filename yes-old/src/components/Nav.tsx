import { NavLink } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <span className="nav__mark">esukunzu</span>
      <div className="nav__links">
        <NavLink to="/" className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`} aria-current="page">
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`} aria-current="page">
          About
        </NavLink>
        <NavLink to="/focus" className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`} aria-current="page">
          Focus
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`} aria-current="page">
          Contact
        </NavLink>
      </div>
    </nav>
  )
}