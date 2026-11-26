
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Phone,
  Mail,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? 'text-blue-700'
        : 'text-gray-600 hover:text-blue-700'
    }`

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Contact information bar */}
      <div className="hidden bg-[#102B4E] px-6 py-3 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-7 text-xs">
            <a
              href="tel:+17044127794"
              className="flex items-center gap-2 transition hover:text-blue-200"
            >
              <Phone size={14} />
              +1 (704) 412-7794
            </a>

            <a
              href="mailto:globalbusinessoffice@gmail.com"
              className="flex items-center gap-2 transition hover:text-blue-200"
            >
              <Mail size={14} />
              globalbusinessoffice@gmail.com
            </a>
          </div>

          <p className="text-xs text-blue-100">
            Professional Residential & Commercial Cleaning
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <div className="px-5 md:px-6">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between">
          {/* Company logo / name */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102B4E] text-lg font-extrabold text-white">
              GB
            </div>

            <div>
              <h1 className="text-sm font-extrabold tracking-wide text-[#102B4E] sm:text-base">
                GLOBAL BUSINESS OFFICE
              </h1>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-blue-700">
                LLC · CLEANING SERVICES
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#102B4E] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Get a Quote
              <ArrowRight size={16} />
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-[#102B4E] transition hover:bg-gray-100 lg:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={linkClass}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#102B4E] px-5 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Request a Quote
              <ArrowRight size={17} />
            </Link>

            <div className="border-t border-gray-100 pt-5">
              <a
                href="tel:+17044127794"
                className="mb-3 flex items-center gap-3 text-sm text-gray-600"
              >
                <Phone size={17} className="text-blue-700" />
                +1 (704) 412-7794
              </a>

              <a
                href="mailto:globalbusinessoffice@gmail.com"
                className="flex items-center gap-3 break-all text-sm text-gray-600"
              >
                <Mail size={17} className="shrink-0 text-blue-700" />
                globalbusinessoffice@gmail.com
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
