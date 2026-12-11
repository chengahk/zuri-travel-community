import { useState } from 'react'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import { LockKeyhole, ArrowRight } from 'lucide-react'

function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setError('Password reset is unavailable until Supabase is configured.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password,
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setMessage('Password updated successfully. You can now sign in.')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-5">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 md:p-10">

        <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center mb-7">
          <LockKeyhole size={30} className="text-[#123B63]" />
        </div>

        <h1 className="text-3xl font-bold text-[#123B63] mb-3">
          Reset Your Password
        </h1>

        <p className="text-slate-500 mb-8">
          Create a new secure password for your Zuri administrator account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-semibold text-slate-700 mb-2">
              New Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your new password"
              required
              minLength={8}
              className="w-full rounded-full border border-slate-200 px-5 py-4 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-2">
              Confirm New Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your new password"
              required
              minLength={8}
              className="w-full rounded-full border border-slate-200 px-5 py-4 outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#123B63] text-white rounded-full py-4 font-semibold flex items-center justify-center gap-2 hover:bg-[#092A46] disabled:opacity-50"
          >
            {loading ? 'Updating Password...' : 'Update Password'}
            {!loading && <ArrowRight size={20} />}
          </button>

        </form>

      </div>
    </div>
  )
}

export default ResetPassword