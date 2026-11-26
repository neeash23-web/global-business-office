
import { useEffect, useMemo, useState } from 'react'

import {
  Search,
  Users,
  Mail,
  Phone,
  Eye,
  UserRound,
  RefreshCw,
  AlertCircle,
  ClipboardList,
  MapPin,
  CalendarDays,
  X,
} from 'lucide-react'

import API_URL from '../../config/api'

// Format dates
const formatDate = (date) => {
  if (!date) return 'Not available'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Not available'
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsedDate)
}

// Customer details modal
function CustomerDetailsModal({ customer, onClose }) {
  if (!customer) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#102B4E]">
              Customer Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Complete customer information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer details"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={21} />
          </button>
        </div>

        <div className="mb-6 flex items-center gap-4 rounded-xl bg-blue-50 p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#102B4E]">
            <UserRound size={30} />
          </div>

          <div>
            <h3 className="font-bold text-[#102B4E]">
              {customer.full_name}
            </h3>

            <p className="text-sm text-gray-500">
              Customer #{customer.customer_id}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="mt-1 text-blue-700" size={19} />

            <div>
              <p className="text-xs text-gray-500">Email Address</p>
              <p className="break-all font-semibold text-gray-800">
                {customer.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 text-blue-700" size={19} />

            <div>
              <p className="text-xs text-gray-500">Phone Number</p>
              <p className="font-semibold text-gray-800">
                {customer.phone || 'Not provided'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 text-blue-700" size={19} />

            <div>
              <p className="text-xs text-gray-500">Address</p>
              <p className="font-semibold text-gray-800">
                {customer.address || 'Not provided'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays className="mt-1 text-blue-700" size={19} />

            <div>
              <p className="text-xs text-gray-500">Customer Since</p>
              <p className="font-semibold text-gray-800">
                {formatDate(customer.created_at)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ClipboardList className="mt-1 text-blue-700" size={19} />

            <div>
              <p className="text-xs text-gray-500">Total Quote Requests</p>
              <p className="font-semibold text-gray-800">
                {customer.total_requests ?? 0}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full rounded-xl bg-[#102B4E] px-5 py-3 font-semibold text-white transition hover:bg-blue-900"
        >
          Close Details
        </button>
      </div>
    </div>
  )
}

// Main Customers Page
export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  // Retrieve customers from the backend
  const fetchCustomers = async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }

    setError('')

    try {
      const response = await fetch(
        `${API_URL}/api/admin/customers`,
        {
          credentials: 'include',
        },
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to retrieve customers.',
        )
      }

      setCustomers(data.customers || [])
    } catch (err) {
      setError(
        err.message ||
          'Something went wrong while retrieving customers.',
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])

  // Search customers
  const filteredCustomers = useMemo(() => {
    const searchTerm = search.toLowerCase().trim()

    if (!searchTerm) return customers

    return customers.filter((customer) =>
      [
        customer.full_name,
        customer.email,
        customer.phone,
        customer.address,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(searchTerm),
        ),
    )
  }, [customers, search])

  // Calculate statistics
  const totalCustomers = customers.length

  const totalRequests = customers.reduce(
    (total, customer) =>
      total + Number(customer.total_requests || 0),
    0,
  )

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-[#102B4E]">
            Customer Management
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage registered customers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchCustomers(true)}
          disabled={loading || refreshing}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-[#102B4E] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={refreshing ? 'animate-spin' : ''}
          />

          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Customers
              </p>

              <h3 className="mt-2 text-3xl font-extrabold text-[#102B4E]">
                {totalCustomers}
              </h3>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Quote Requests
              </p>

              <h3 className="mt-2 text-3xl font-extrabold text-[#102B4E]">
                {totalRequests}
              </h3>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <ClipboardList size={25} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email, phone or address..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />

          <div>
            <p className="font-semibold">
              Unable to load customers
            </p>

            <p className="mt-1 text-sm">{error}</p>

            <button
              type="button"
              onClick={() => fetchCustomers()}
              className="mt-2 text-sm font-bold underline"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Customers Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#102B4E]">
              Registered Customers
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              {filteredCustomers.length} customer(s) displayed
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <RefreshCw
              size={30}
              className="animate-spin text-blue-700"
            />

            <p className="mt-4 text-sm text-gray-500">
              Loading customer records...
            </p>
          </div>
        ) : error ? (
          <div className="py-12 text-center text-sm text-gray-500">
            Customer records could not be displayed.
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users size={40} className="text-gray-300" />

            <h3 className="mt-4 font-bold text-gray-700">
              No customers found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {search
                ? 'Try using a different search term.'
                : 'Customer records will appear here when available.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Customer
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Contact
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Quote Requests
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Customer Since
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.customer_id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#102B4E]">
                          <UserRound size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-[#102B4E]">
                            {customer.full_name}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Customer #{customer.customer_id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail size={15} className="text-gray-400" />
                          {customer.email}
                        </p>

                        <p className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={15} className="text-gray-400" />
                          {customer.phone || 'Not provided'}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                        {customer.total_requests ?? 0}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {formatDate(customer.created_at)}
                    </td>

                    <td className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomer(customer)}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <CustomerDetailsModal
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}
    </div>
  )
}
