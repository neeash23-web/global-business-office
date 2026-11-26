
import { Routes, Route, Outlet } from 'react-router-dom'

// Public website components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Public website pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

// Admin components and pages
import AdminLayout from './admin/layouts/AdminLayout'
import ProtectedAdminRoute from './admin/layouts/ProtectedAdminRoute'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminQuotes from './admin/pages/AdminQuotes'
import AdminCustomers from './admin/pages/AdminCustomers'
import AdminAuditHistory from './admin/pages/AdminAuditHistory'
import AdminLogin from './admin/pages/AdminLogin'
import AdminProfile from './admin/pages/AdminProfile'

// Layout for the public website
function PublicLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Public Website Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Administrator Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Protected Administrator Routes */}
      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />

          <Route
            path="quotes"
            element={<AdminQuotes />}
          />

          <Route
            path="customers"
            element={<AdminCustomers />}
          />

          <Route
            path="audit-history"
            element={<AdminAuditHistory />}
          />

          <Route
            path="profile"
            element={<AdminProfile />}
          />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
