
import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Eye,
  CalendarDays,
  ClipboardList,
  Clock,
  CheckCircle,
  RefreshCw,
  AlertCircle,
  Users,
} from 'lucide-react'

import { csrfHeaders } from '../utils/csrf'
import API_URL from '../../config/api'

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-50 text-amber-700',
    'In Progress': 'bg-blue-50 text-blue-700',
    Completed: 'bg-green-50 text-green-700',
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  )
}

function formatDate(date) {
  if (!date) return 'Not specified'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Not specified'
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsedDate)
}

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedQuote, setSelectedQuote] = useState(null)

  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Retrieve quote requests from PostgreSQL
  const fetchQuotes = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `${API_URL}/api/admin/quotes`,
        {
          credentials: 'include',
        },
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to retrieve quote requests.',
        )
      }

      setQuotes(result.quotes || [])
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the server.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuotes()
  }, [])

  // Search and filter quote requests
  const filteredQuotes = useMemo(() => {
    return quotes.filter((quote) => {
      const searchValue = search.toLowerCase().trim()

      const searchableValues = [
        quote.quote_id,
        quote.full_name,
        quote.email,
        quote.phone,
        quote.service_name,
      ]

      const matchesSearch = searchableValues.some((value) =>
        String(value ?? '').toLowerCase().includes(searchValue),
      )

      const matchesStatus =
        statusFilter === 'All' ||
        quote.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [quotes, search, statusFilter])

  // Summary statistics
  const pendingCount = quotes.filter(
    (quote) => quote.status === 'Pending',
  ).length

  const progressCount = quotes.filter(
    (quote) => quote.status === 'In Progress',
  ).length

  const completedCount = quotes.filter(
    (quote) => quote.status === 'Completed',
  ).length

  // Update quote status with CSRF protection
  const handleStatusUpdate = async (quoteId, newStatus) => {
    try {
      setUpdating(true)
      setError('')
      setSuccess('')

      // Retrieve a fresh CSRF token
      const headers = await csrfHeaders()

      const response = await fetch(
        `${API_URL}/api/admin/quotes/${quoteId}/status`,
        {
          method: 'PATCH',
          headers,
          credentials: 'include',
          body: JSON.stringify({
            status: newStatus,
          }),
        },
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to update quote status.',
        )
      }

      setQuotes((previousQuotes) =>
        previousQuotes.map((quote) =>
          quote.quote_id === quoteId
            ? { ...quote, status: result.quote.status }
            : quote,
        ),
      )

      setSelectedQuote((previousQuote) =>
        previousQuote?.quote_id === quoteId
          ? { ...previousQuote, status: result.quote.status }
          : previousQuote,
      )

      setSuccess(result.message)
    } catch (err) {
      setError(
        err.message || 'Unable to update the quote status.',
      )
    } finally {
      setUpdating(false)
    }
  }

  const statistics = [
    {
      title: 'Total Requests',
      value: quotes.length,
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Pending',
      value: pendingCount,
      icon: Clock,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'In Progress',
      value: progressCount,
      icon: Users,
      color: 'bg-purple-50 text-purple-700',
    },
    {
      title: 'Completed',
      value: completedCount,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-700',
    },
  ]

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Business Management
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#102B4E] md:text-3xl">
            Quote Requests
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Review and manage customer cleaning enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchQuotes}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-[#102B4E] transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </section>

      {/* Notifications */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
          {success}
        </div>
      )}

      {/* Statistics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={24} />
                </div>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-[#102B4E]">
                {loading ? '...' : stat.value}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Live database records
              </p>
            </div>
          )
        })}
      </section>

      {/* Quote Requests Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-[#102B4E]">
              All Quote Requests
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Customer enquiries retrieved from PostgreSQL.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search requests..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-700 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-700"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">
            Loading quote requests...
          </div>
        ) : filteredQuotes.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList
              size={38}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-semibold text-gray-600">
              No quote requests found.
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    'Request ID',
                    'Customer',
                    'Service',
                    'Preferred Date',
                    'Status',
                    'Action',
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredQuotes.map((quote) => (
                  <tr
                    key={quote.quote_id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-5 text-sm font-bold text-[#102B4E]">
                      #{quote.quote_id}
                    </td>

                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-gray-800">
                        {quote.full_name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {quote.email}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {quote.service_name}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {formatDate(quote.preferred_date)}
                    </td>

                    <td className="px-6 py-5">
                      <StatusBadge status={quote.status} />
                    </td>

                    <td className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedQuote(quote)
                          setSuccess('')
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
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

        <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
          Showing {filteredQuotes.length} of {quotes.length} requests
        </div>
      </section>

      {/* Quote Details Modal */}
      {selectedQuote && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setSelectedQuote(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-dialog-title"
            className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  Request #{selectedQuote.quote_id}
                </p>

                <h3
                  id="quote-dialog-title"
                  className="mt-2 text-xl font-extrabold text-[#102B4E]"
                >
                  Quote Details
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                aria-label="Close quote details"
                className="text-2xl text-gray-400 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Customer Name
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedQuote.full_name}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Email Address
                  </p>

                  <p className="mt-1 break-all text-sm text-gray-700">
                    {selectedQuote.email}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Phone Number
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {selectedQuote.phone}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Requested Service
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-700">
                    {selectedQuote.service_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Property Type
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {selectedQuote.property_type}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Preferred Date
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm text-gray-700">
                  <CalendarDays size={17} className="text-blue-700" />
                  {formatDate(selectedQuote.preferred_date)}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Customer Message
                </p>

                <div className="mt-2 whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                  {selectedQuote.message}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase text-gray-400">
                  Request Status
                </p>

                <select
                  value={selectedQuote.status}
                  disabled={updating}
                  onChange={(event) =>
                    handleStatusUpdate(
                      selectedQuote.quote_id,
                      event.target.value,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 outline-none focus:border-blue-700 disabled:opacity-50"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                {updating && (
                  <p className="mt-2 text-xs text-blue-700">
                    Updating request status...
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Submitted On
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {formatDate(selectedQuote.created_at)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedQuote(null)}
              className="mt-7 w-full rounded-lg bg-[#102B4E] py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
