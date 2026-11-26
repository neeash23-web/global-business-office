
import { useEffect, useState } from 'react'
import {
  UserRound,
  Mail,
  ShieldCheck,
  Save,
  LockKeyhole,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

import { csrfHeaders } from '../utils/csrf'
import API_URL from '../../config/api'

export default function AdminProfile() {
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    role: '',
    adminId: '',
  })

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [loading, setLoading] = useState(true)
  const [savingProfile, setSavingProfile] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)

  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Retrieve administrator profile
  const fetchProfile = async () => {
    try {
      setLoading(true)

      const response = await fetch(`${API_URL}/api/auth/me`, {
        credentials: 'include',
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load profile.')
      }

      setProfile({
        fullName: data.admin.fullName || '',
        email: data.admin.email || '',
        role: data.admin.role || '',
        adminId: data.admin.adminId || '',
      })
    } catch (error) {
      setProfileError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  // Update administrator profile
  const handleProfileSubmit = async (event) => {
    event.preventDefault()

    setProfileMessage('')
    setProfileError('')
    setSavingProfile(true)

    try {
      const headers = await csrfHeaders()

      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'PATCH',
        headers,
        credentials: 'include',
        body: JSON.stringify({
          fullName: profile.fullName,
          email: profile.email,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update profile.')
      }

      setProfile({
        ...profile,
        fullName: data.admin.fullName,
        email: data.admin.email,
        role: data.admin.role,
        adminId: data.admin.adminId,
      })

      setProfileMessage(data.message)
    } catch (error) {
      setProfileError(error.message)
    } finally {
      setSavingProfile(false)
    }
  }

  // Change administrator password
  const handlePasswordSubmit = async (event) => {
    event.preventDefault()

    setPasswordMessage('')
    setPasswordError('')

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError('Your new passwords do not match.')
      return
    }

    if (passwords.newPassword.length < 12) {
      setPasswordError('Your new password must contain at least 12 characters.')
      return
    }

    setChangingPassword(true)

    try {
      const headers = await csrfHeaders()

      const response = await fetch(
        `${API_URL}/api/auth/change-password`,
        {
          method: 'PATCH',
          headers,
          credentials: 'include',
          body: JSON.stringify({
            currentPassword: passwords.currentPassword,
            newPassword: passwords.newPassword,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to change password.')
      }

      setPasswordMessage(data.message)

      setPasswords({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
    } catch (error) {
      setPasswordError(error.message)
    } finally {
      setChangingPassword(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  const labelClass =
    'mb-2 block text-sm font-semibold text-slate-700'

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <RefreshCw className="animate-spin text-blue-600" size={28} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your administrator information and account security.
        </p>
      </div>

      {profileError && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {profileError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        {/* Profile information */}
        <div className="space-y-6 xl:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <UserRound size={22} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Personal Information
                </h2>
                <p className="text-sm text-slate-500">
                  Update your administrator details.
                </p>
              </div>
            </div>

            {profileMessage && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle size={18} />
                {profileMessage}
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div>
                <label className={labelClass}>
                  Full Name
                </label>

                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(event) =>
                    setProfile({
                      ...profile,
                      fullName: event.target.value,
                    })
                  }
                  className={inputClass}
                  placeholder="Enter your full name"
                  maxLength={150}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    setProfile({
                      ...profile,
                      email: event.target.value,
                    })
                  }
                  className={inputClass}
                  placeholder="Enter your email address"
                  maxLength={150}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Administrator Role
                </label>

                <input
                  type="text"
                  value={profile.role}
                  className={`${inputClass} bg-slate-50`}
                  readOnly
                />
                <p className="mt-1 text-xs text-slate-400">
                  Your administrator role cannot be changed here.
                </p>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingProfile ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}

                {savingProfile ? 'Saving Changes...' : 'Save Changes'}
              </button>
            </form>
          </section>

          {/* Password management */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-700">
                <LockKeyhole size={22} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Change Password
                </h2>
                <p className="text-sm text-slate-500">
                  Protect your administrator account.
                </p>
              </div>
            </div>

            {passwordMessage && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle size={18} />
                {passwordMessage}
              </div>
            )}

            {passwordError && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={18} />
                {passwordError}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <div>
                <label className={labelClass}>
                  Current Password
                </label>

                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={passwords.currentPassword}
                    onChange={(event) =>
                      setPasswords({
                        ...passwords,
                        currentPassword: event.target.value,
                      })
                    }
                    className={`${inputClass} pr-12`}
                    placeholder="Enter current password"
                    autoComplete="current-password"
                    maxLength={128}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Toggle current password visibility"
                  >
                    {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  New Password
                </label>

                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwords.newPassword}
                    onChange={(event) =>
                      setPasswords({
                        ...passwords,
                        newPassword: event.target.value,
                      })
                    }
                    className={`${inputClass} pr-12`}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    minLength={12}
                    maxLength={128}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Toggle new password visibility"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  Use at least 12 characters.
                </p>
              </div>

              <div>
                <label className={labelClass}>
                  Confirm New Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwords.confirmPassword}
                    onChange={(event) =>
                      setPasswords({
                        ...passwords,
                        confirmPassword: event.target.value,
                      })
                    }
                    className={`${inputClass} pr-12`}
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    maxLength={128}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Toggle confirmation password visibility"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={changingPassword}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {changingPassword ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : (
                  <ShieldCheck size={18} />
                )}

                {changingPassword ? 'Updating Password...' : 'Update Password'}
              </button>
            </form>
          </section>
        </div>

        {/* Account summary */}
        <aside>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <UserRound size={36} />
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                {profile.fullName}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {profile.role}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                <CheckCircle size={14} />
                Active Account
              </span>
            </div>

            <div className="my-6 border-t border-slate-100" />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 text-slate-400" />

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    Email Address
                  </p>
                  <p className="break-all text-sm font-medium text-slate-700">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 text-slate-400" />

                <div>
                  <p className="text-xs text-slate-400">
                    Administrator ID
                  </p>
                  <p className="text-sm font-medium text-slate-700">
                    #{profile.adminId}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
