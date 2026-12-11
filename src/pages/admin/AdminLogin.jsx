import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LockKeyhole, Mail, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import BrandLogo from '../../components/branding/BrandLogo'

function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')
  const [resetLoading, setResetLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email.trim(), password)

      if (result.success) {
        navigate('/admin/dashboard', { replace: true })
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    setResetMessage('')
    setResetError('')

    if (!email.trim()) {
      setResetError('Please enter your email address first.')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setResetError('Password reset is unavailable until Supabase is configured.')
      return
    }

    setResetLoading(true)

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/admin/reset-password`,
        }
      )

      if (error) {
        setResetError(error.message)
      } else {
        setResetMessage(
          'Password reset link sent. Check your email.'
        )
      }
    } catch (err) {
      setResetError(err.message || 'Could not send reset email.')
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">

        <div className="text-center mb-8 flex flex-col items-center">
          <BrandLogo className="items-center" />

          <h1 className="text-2xl font-bold text-[#123B63] mt-8">
            Administration Portal
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to manage Zuri Travel.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">

          <div className="mb-7">
            <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center">
              <LockKeyhole className="text-[#123B63]" size={23} />
            </div>

            <h2 className="text-xl font-bold text-[#123B63] mt-5">
              Welcome back
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter your administrator credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-sky-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div className="text-right mt-2">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={resetLoading}
                  className="text-sm text-[#123B63] font-semibold hover:underline disabled:opacity-50"
                >
                  {resetLoading ? 'Sending...' : 'Forgot Password?'}
                </button>
              </div>

              {resetError && (
                <p className="text-red-600 text-sm mt-2">
                  {resetError}
                </p>
              )}

              {resetMessage && (
                <p className="text-green-600 text-sm mt-2">
                  {resetMessage}
                </p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg p-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#123B63] hover:bg-[#092A46] disabled:opacity-60 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? 'Signing in...' : 'Sign In'}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-xs text-center text-slate-400 mt-7">
            Authorized Zuri administrators only.
          </p>

        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} Zuri Travel Community
        </p>

      </div>
    </div>
  )
}

export default AdminLogin