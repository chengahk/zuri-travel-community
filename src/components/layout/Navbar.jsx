import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Our Story', path: '/about' },
  { name: 'Adventures', path: '/events' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Our Memories', path: '/gallery' },
]

const linkClass = ({ isActive }) =>
  `zuri-nav-link ${isActive ? 'is-active' : ''}`

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    closeMenu()
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="zuri-navbar">
      <nav className="zuri-navbar__inner" aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} className="zuri-navbar__brand">
          <span className="zuri-wordmark" aria-label="Zuri Travel Community">ZURI<span>.</span></span>
        </Link>

        <div className="zuri-navbar__links">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass}>
              {item.name}
            </NavLink>
          ))}
        </div>

        <Link to="/events" className="zuri-button zuri-button--orange zuri-navbar__cta">
          Join an Adventure <ArrowUpRight size={17} />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="zuri-navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="zuri-mobile-nav">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={closeMenu} className={linkClass}>
              {item.name}
            </NavLink>
          ))}
          <Link to="/events" onClick={closeMenu} className="zuri-button zuri-button--orange">
            Join an Adventure <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
