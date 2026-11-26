
import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  ClipboardList,
  Users,
  ShieldCheck,
  UserRound,
  Globe,
  LogOut,
  Building2,
  X,
} from 'lucide-react'

import { csrfHeaders } from '../utils/csrf'
import API_URL from '../../config/api'

const navigation = [
  {
    name: 'Dashboard',
    path: '/admin',
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: 'Quote Requests',
    path: '/admin/quotes',
    icon: ClipboardList,
  },
  {
    name: 'Customers',
    path: '/admin/customers',
    icon: Users,
  },
  {
    name: 'Audit History',
    path: '/admin/audit-history',
    icon: ShieldCheck,
  },
  {
    name: 'My Profile',
    path: '/admin/profile',
    icon: UserRound,
  },
]

export default function AdminSidebar({ open, onClose }) {
  const navigate = useNavigate()

  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  // Administrator logout with CSRF protection
  const handleLogout = async () => {
    if (loggingOut) return

    setLoggingOut(true)
    setLogoutError('')

    try {
      const headers = await csrfHeaders()

      const response = await fetch(
        `${API_URL}/api/auth/logout`,
        {
          method: 'POST',
          headers,
          credentials: 'include',
        },
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to log out. Please try again.',
        )
      }

      navigate('/admin/login', { replace: true })
    } catch (error) {
      setLogoutError(
        error.message || 'Something went wrong during logout.',
      )
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#102B4E] text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#102B4E]">
              <Building2 size={24} />
            </div>

            <div>
              <h2 className="text-sm font-extrabold tracking-wide">
                GLOBAL BUSINESS
              </h2>

              <p className="text-xs tracking-widest text-blue-200">
                ADMINISTRATION
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="text-blue-100 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={23} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-white text-[#102B4E] shadow-lg'
                        : 'text-blue-100 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={20} />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="mt-auto space-y-2 border-t border-white/10 p-5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
          >
            <Globe size={19} />
            View Website
          </a>

          {logoutError && (
            <p className="rounded-lg bg-red-500/10 p-3 text-xs text-red-200">
              {logoutError}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/10 hover:text-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={19} />

            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </aside>
    </>
  )
}
