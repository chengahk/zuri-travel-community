import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Map, CalendarDays, Users, MapPin, Images,
  Star, Mail, Settings, LogOut, Compass
} from 'lucide-react'
import BrandLogo from '../branding/BrandLogo'

const primaryLinks = [
  { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Adventures', to: '/admin/adventures', icon: Compass },
  { label: 'Registrations', to: '/admin/dashboard#registrations', icon: Users },
]
const plannedLinks = [
  { label: 'Destinations', icon: MapPin },
  { label: 'Gallery', icon: Images },
  { label: 'Reviews', icon: Star },
  { label: 'Messages', icon: Mail },
]

export default function AdminSidebar({ open, onClose, onLogout }) {
  return (
    <>
      <button className={`admin-sidebar-backdrop ${open ? 'is-visible' : ''}`} onClick={onClose} aria-label="Close navigation" />
      <aside className={`admin-sidebar ${open ? 'is-open' : ''}`}>
        <div className="admin-sidebar__brand">
          <BrandLogo />
          <span className="admin-sidebar__workspace">CONTROL CENTRE</span>
        </div>

        <div className="admin-sidebar__section-label">WORKSPACE</div>
        <nav className="admin-sidebar__nav" aria-label="Admin navigation">
          {primaryLinks.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/admin/dashboard'}
              onClick={onClose}
              className={({ isActive }) => `admin-sidebar__link ${isActive ? 'is-active' : ''}`}>
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__section-label admin-sidebar__section-label--spaced">MANAGE</div>
        <nav className="admin-sidebar__nav" aria-label="Management modules">
          {plannedLinks.map(({ label, icon: Icon }) => (
            <div key={label} className="admin-sidebar__link is-disabled" title={`${label} management is coming in a later development stage`}>
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
              <span className="admin-sidebar__soon">Soon</span>
            </div>
          ))}
        </nav>

        <div className="admin-sidebar__bottom">
          <div className="admin-sidebar__section-label">PREFERENCES</div>
          <div className="admin-sidebar__link is-disabled"><Settings size={18} /><span>Settings</span><span className="admin-sidebar__soon">Soon</span></div>
          <button className="admin-sidebar__logout" onClick={onLogout}>
            <LogOut size={18} /><span>Sign out</span>
          </button>
          <div className="admin-sidebar__version">Zuri Travel Community <span>Admin workspace</span></div>
        </div>
      </aside>
    </>
  )
}
