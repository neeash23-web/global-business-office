
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react'

import API_URL from '../../config/api'

export default function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showHelp, setShowHelp] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            email,
            password,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.')
      }

      navigate('/admin', { replace: true })
    } catch (err) {
      setError(
        err.message ||
        'Unable to connect to the server. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Branding Section */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-[#102B4E] p-12 text-white">

        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#102B4E]">
            <Building2 size={28} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              GLOBAL BUSINESS OFFICE
            </h1>
            <p className="text-xs tracking-widest text-blue-200">
              LLC
            </p>
          </div>
        </Link>

        <div className="max-w-lg">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-400/20">
            <ShieldCheck size={38} />
          </div>

          <h2 className="text-4xl font-bold leading-tight">
            Administrator Portal
          </h2>

          <p className="mt-5 text-lg leading-8 text-blue-100">
            Manage quote requests, customer information and
            business operations from one secure dashboard.
          </p>
        </div>

        <p className="text-sm text-blue-200">
          © {new Date().getFullYear()} GLOBAL BUSINESS OFFICE, LLC.
          All rights reserved.
        </p>

      </div>

      {/* Login Section */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

        <div className="w-full max-w-md">

          {/* Mobile Branding */}
          <Link to="/" className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102B4E] text-white">
              <Building2 size={25} />
            </div>

            <div>
              <h1 className="font-bold text-[#102B4E]">
                GLOBAL BUSINESS OFFICE
              </h1>
              <p className="text-xs text-gray-500">
                Administrator Portal
              </p>
            </div>
          </Link>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
              Secure Access
            </p>

            <h2 className="text-3xl font-bold text-[#102B4E]">
              Welcome Back
            </h2>

            <p className="mt-3 leading-7 text-gray-500">
              Enter your administrator credentials to access
              the management dashboard.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="username"
                  required
                  maxLength={150}
                  className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  maxLength={128}
                  className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-12 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#102B4E]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#102B4E] px-6 py-4 font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}
            </button>

          </form>

          {/* Password Help */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="text-sm font-medium text-blue-700 hover:underline"
            >
              Need help accessing your account?
            </button>

            {showHelp && (
              <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm leading-6 text-gray-600">
                Password recovery is not configured yet.
                Please contact your system administrator.
              </p>
            )}
          </div>

          <div className="mt-10 border-t border-gray-200 pt-6 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 transition hover:text-blue-700"
            >
              ← Return to Website
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Protected Administrator Access
          </p>

        </div>
      </div>
    </div>
  )
}
