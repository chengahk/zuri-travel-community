import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    const result = await logout()
    if (!result?.success) console.error(result?.error || 'Unable to sign out.')
  }

  return (
    <div className="admin-shell">
      <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} onLogout={handleLogout} />
      <div className="admin-shell__main">
        <AdminTopbar user={user} onMenuClick={() => setMenuOpen(true)} />
        <div className="admin-shell__content">{children}</div>
      </div>
    </div>
  )
}
