
import { useCallback, useEffect, useState } from 'react'

import {
  Search,
  RefreshCw,
  ShieldCheck,
  Mail,
  ClipboardList,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react'

import API_URL from '../../config/api'

const formatDate = (date) => {
  if (!date) return 'Not available'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Not available'
  }

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsedDate)
}

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  Completed: 'bg-green-100 text-green-700',
}

const notificationStyles = {
  Pending: 'bg-amber-100 text-amber-700',
  Sent: 'bg-green-100 text-green-700',
  Failed: 'bg-red-100 text-red-700',
}

function NotificationBadge({ status }) {
  const Icon =
    status === 'Sent'
      ? CheckCircle
      : status === 'Failed'
        ? XCircle
        : Clock

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
        notificationStyles[status] ||
        'bg-slate-100 text-slate-600'
      }`}
    >
      <Icon size={13} />
      {status || 'Unknown'}
    </span>
  )
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
        statusStyles[status] ||
        'bg-slate-100 text-slate-600'
      }`}
    >
      {status || 'Unknown'}
    </span>
  )
}

export default function AdminAuditHistory() {
  const [history, setHistory] = useState([])

  const [statistics, setStatistics] = useState({
    total_activities: 0,
    emails_sent: 0,
    failed_notifications: 0,
  })

  const [search, setSearch] = useState('')
  const [notificationStatus, setNotificationStatus] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  // Retrieve audit records and database-wide statistics
  const fetchHistory = useCallback(async () => {
    try {
      setError('')

      const params = new URLSearchParams()

      if (search.trim()) {
        params.set('search', search.trim())
      }

      if (notificationStatus) {
        params.set('notificationStatus', notificationStatus)
      }

      const response = await fetch(
        `${API_URL}/api/admin/audit-history?${params.toString()}`,
        {
          credentials: 'include',
        },
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to retrieve audit history.',
        )
      }

      setHistory(data.history || [])

      setStatistics({
        total_activities:
          data.statistics?.total_activities ?? 0,

        emails_sent:
          data.statistics?.emails_sent ?? 0,

        failed_notifications:
          data.statistics?.failed_notifications ?? 0,
      })
    } catch (fetchError) {
      setError(
        fetchError.message ||
          'Something went wrong while retrieving audit history.',
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [search, notificationStatus])

  useEffect(() => {
    fetchHistory()
  }, [fetchHistory])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchHistory()
  }

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-[#102B4E]">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-[#102B4E]">
              Audit History
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor administrator activity and customer email notifications.
            </p>
          </div>
        </div>
      </div>

      {/* Database-Wide Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Total Activities
            </p>

            <ClipboardList className="text-blue-600" size={22} />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#102B4E]">
            {statistics.total_activities}
          </h2>

          <p className="mt-2 text-xs text-slate-400">
            All recorded status changes
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Emails Sent
            </p>

            <Mail className="text-green-600" size={22} />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-green-600">
            {statistics.emails_sent}
          </h2>

          <p className="mt-2 text-xs text-slate-400">
            Successfully delivered by email service
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">
              Failed Notifications
            </p>

            <AlertCircle className="text-red-600" size={22} />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-red-600">
            {statistics.failed_notifications}
          </h2>

          <p className="mt-2 text-xs text-slate-400">
            Notifications that encountered errors
          </p>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">

          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search quote ID, customer, administrator..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={notificationStatus}
            onChange={(event) =>
              setNotificationStatus(event.target.value)
            }
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">All Notifications</option>
            <option value="Pending">Pending</option>
            <option value="Sent">Sent</option>
            <option value="Failed">Failed</option>
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#102B4E] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'animate-spin' : ''}
            />

            Refresh
          </button>

        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Audit History Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-bold text-[#102B4E]">
            Activity Records
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            A record of quote status changes and notification outcomes.
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading audit history...
          </div>
        ) : history.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList
              size={40}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-4 font-bold text-slate-700">
              No audit records found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Quote status changes will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">

              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4">Quote</th>
                  <th className="px-6 py-4">Status Change</th>
                  <th className="px-6 py-4">Customer Email</th>
                  <th className="px-6 py-4">Administrator</th>
                  <th className="px-6 py-4">Notification</th>
                  <th className="px-6 py-4">Date & Time</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {history.map((item) => (
                  <tr
                    key={item.history_id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-5">
                      <span className="font-bold text-[#102B4E]">
                        #{item.quote_id}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-col items-start gap-2">
                        <StatusBadge
                          status={item.previous_status}
                        />

                        <span className="text-xs font-semibold text-slate-400">
                          changed to
                        </span>

                        <StatusBadge
                          status={item.new_status}
                        />
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-600">
                      {item.customer_email}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                      {item.administrator_name}
                    </td>

                    <td className="px-6 py-5">
                      <NotificationBadge
                        status={item.notification_status}
                      />

                      {item.notification_error && (
                        <p className="mt-2 max-w-48 text-xs text-red-600">
                          {item.notification_error}
                        </p>
                      )}
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-500">
                      {formatDate(item.changed_at)}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  )
}
