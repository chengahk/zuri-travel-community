import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import { useEffect } from 'react'

// Public layout
import PublicLayout from '../layouts/PublicLayout'

// Public pages
import Home from '../pages/public/Home'
import About from '../pages/public/About'
import Packages from '../pages/public/Packages'
import Events from '../pages/public/Events'
import EventDetails from '../pages/public/EventDetails'
import Gallery from '../pages/public/Gallery'
import Contact from '../pages/public/Contact'
import Reviews from '../pages/public/Reviews'
import NotFound from '../pages/public/NotFound'
import Destinations from '../pages/public/Destinations'
import DestinationDetails from '../pages/public/DestinationDetails'

// Admin pages
import AdminLogin from '../pages/admin/AdminLogin'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdventuresManagement from '../pages/admin/AdventuresManagement'
import ResetPassword from '../pages/admin/ResetPassword'

// Admin protection
import RequireAdmin from './RequireAdmin'

// Scroll to top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function AppRoutes() {
  return (
    <BrowserRouter basename="/zuri-travel-community">
      <ScrollToTop />

      <Routes>

        {/* PUBLIC WEBSITE */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />

          {/* DESTINATIONS */}
          <Route path="/destinations" element={<Destinations />} />
          <Route
            path="/destinations/:slug"
            element={<DestinationDetails />}
          />

          {/* NOT FOUND */}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* PASSWORD RESET */}
        <Route
          path="/admin/reset-password"
          element={<ResetPassword />}
        />

        {/* PROTECTED ADMIN ROUTES */}
        <Route element={<RequireAdmin />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/adventures"
            element={<AdventuresManagement />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
