
import { useLocation } from 'react-router-dom'
import {
  Menu,
  Bell,
  UserCircle,
  ChevronDown,
} from 'lucide-react'

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/quotes': 'Quote Requests',
  '/admin/customers': 'Customers',
}

export default function AdminHeader({ onMenuClick }) {
  const location = useLocation()

  const pageTitle =
    pageTitles[location.pathname] || 'Administration'

  const currentDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-5 md:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="text-xl font-extrabold text-[#102B4E] md:text-2xl">
            {pageTitle}
          </h1>

          <p className="hidden text-xs text-gray-500 sm:block">
            {currentDate}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#102B4E]"
        >
          <Bell size={21} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
        </button>

        <div className="hidden h-9 w-px bg-gray-200 sm:block" />

        <button
          type="button"
          className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-gray-50"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#102B4E]">
            <UserCircle size={27} />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-bold text-[#102B4E]">
              Administrator
            </p>

            <p className="text-xs text-gray-500">
              System Manager
            </p>
          </div>

          <ChevronDown
            size={17}
            className="hidden text-gray-400 sm:block"
          />
        </button>
      </div>
    </header>
  )
}
