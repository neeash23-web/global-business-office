
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

import API_URL from '../../config/api'

export default function ProtectedAdminRoute() {
  const [authorized, setAuthorized] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/auth/me`,
          {
            credentials: 'include',
          },
        )

        if (!response.ok) {
          setAuthorized(false)
          return
        }

        const data = await response.json()

        setAuthorized(data.success === true)
      } catch (error) {
        console.error('Session verification failed:', error)
        setAuthorized(false)
      } finally {
        setChecking(false)
      }
    }

    verifyAdmin()
  }, [])

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />

          <p className="mt-4 text-sm font-medium text-gray-600">
            Verifying administrator session...
          </p>
        </div>
      </div>
    )
  }

  if (!authorized) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
