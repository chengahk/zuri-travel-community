import { Bell, Menu, Search } from 'lucide-react'

export default function AdminTopbar({ user, onMenuClick }) {
  const initials = (user?.email || 'ZA').slice(0, 2).toUpperCase()
  return (
    <header className="admin-topbar">
      <button className="admin-topbar__menu" onClick={onMenuClick} aria-label="Open navigation"><Menu size={21} /></button>
      <div className="admin-topbar__breadcrumb"><span>Workspace</span><b>/</b><strong>Overview</strong></div>
      <div className="admin-topbar__actions">
        <div className="admin-topbar__search"><Search size={16} /><span>Admin workspace</span></div>
        <span className="admin-topbar__divider" />
        <button className="admin-topbar__icon" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="admin-topbar__profile"><span className="admin-topbar__avatar">{initials}</span><span className="admin-topbar__email">{user?.email || 'Administrator'}</span></div>
      </div>
    </header>
  )
}
