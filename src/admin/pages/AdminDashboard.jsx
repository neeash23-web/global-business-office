
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  ClipboardList,
  Clock,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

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

export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `${API_URL}/api/admin/dashboard`,
        {
          credentials: 'include',
        },
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to retrieve dashboard data.',
        )
      }

      setDashboardData(result)
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the dashboard server.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const statistics = dashboardData?.statistics
  const recentQuotes = dashboardData?.recentQuotes || []

  const statCards = [
    {
      title: 'Total Customers',
      value: statistics?.total_customers ?? 0,
      description: 'Registered customers',
      icon: Users,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Total Quote Requests',
      value: statistics?.total_quotes ?? 0,
      description: 'All submitted requests',
      icon: ClipboardList,
      color: 'bg-purple-50 text-purple-700',
    },
    {
      title: 'Pending Requests',
      value: statistics?.pending_quotes ?? 0,
      description: 'Awaiting attention',
      icon: Clock,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: 'Completed Requests',
      value: statistics?.completed_quotes ?? 0,
      description: 'Successfully completed',
      icon: CheckCircle,
      color: 'bg-green-50 text-green-700',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Overview
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#102B4E] md:text-3xl">
            Welcome to Your Dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Monitor your cleaning business operations from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDashboardData}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-[#102B4E] transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh Data
        </button>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />

          <div>
            <p className="font-bold">Dashboard Error</p>
            <p className="mt-1 text-sm">{error}</p>

            <button
              type="button"
              onClick={fetchDashboardData}
              className="mt-2 text-sm font-bold underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Statistics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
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
                {loading ? '...' : Number(stat.value).toLocaleString()}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                {stat.description}
              </p>
            </div>
          )
        })}
      </section>

      {/* Additional Statistics */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-[#102B4E]">
              Requests In Progress
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Requests currently being handled.
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Clock size={24} />
          </div>
        </div>

        <p className="mt-4 text-3xl font-extrabold text-[#102B4E]">
          {loading
            ? '...'
            : Number(statistics?.in_progress_quotes ?? 0).toLocaleString()}
        </p>
      </section>

      {/* Recent Quote Requests */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-[#102B4E]">
              Recent Quote Requests
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              The latest customer enquiries submitted through your website.
            </p>
          </div>

          <Link
            to="/admin/quotes"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
          >
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading recent requests...
          </div>
        ) : recentQuotes.length === 0 ? (
          <div className="p-10 text-center">
            <ClipboardList
              size={35}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-semibold text-gray-600">
              No quote requests yet.
            </p>

            <p className="mt-1 text-sm text-gray-400">
              New customer enquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    'Customer',
                    'Service',
                    'Preferred Date',
                    'Status',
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
                {recentQuotes.map((quote) => (
                  <tr
                    key={quote.quote_id}
                    className="transition hover:bg-gray-50"
                  >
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <h3 className="mb-5 text-lg font-extrabold text-[#102B4E]">
          Quick Actions
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/admin/quotes"
            className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              <h4 className="font-bold text-[#102B4E]">
                Manage Quote Requests
              </h4>

              <p className="mt-1 text-sm text-gray-500">
                Review customer enquiries.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="text-blue-700 transition group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/admin/customers"
            className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              <h4 className="font-bold text-[#102B4E]">
                Manage Customers
              </h4>

              <p className="mt-1 text-sm text-gray-500">
                View registered customer records.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="text-blue-700 transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <p className="text-center text-xs text-gray-400">
        GLOBAL BUSINESS OFFICE, LLC. Administration System
      </p>
    </div>
  )
}
