import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import AdminLayout from '../../components/admin/AdminLayout'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'

import {
  ShieldCheck,
  Users,
  UserCheck,
  CalendarDays,
  Search,
  Download,
  RefreshCw,
  Eye,
  X,
  Phone,
  Mail,
  MessageSquare,
  Clock,
  AlertCircle,
  Pencil,
  Save,
} from 'lucide-react'

const eventNames = {
  'lake-alexandra': 'Lake Alexandra',
  'bvumba-getaway': 'Bvumba Weekend Escape',
  'mazowe-getaway': 'Mazowe Weekend Getaway',
  'nyanga-escape': 'Nyanga 4 Days / 3 Nights',
}

const registrationStatuses = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'cancelled', label: 'Cancelled' },
]

const paymentStatuses = [
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'deposit_paid', label: 'Deposit Paid' },
  { value: 'partially_paid', label: 'Partially Paid' },
  { value: 'fully_paid', label: 'Fully Paid' },
  { value: 'refunded', label: 'Refunded' },
]

function AdminDashboard() {
  const { user } = useAuth()

  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [search, setSearch] = useState('')
  const [selectedEvent, setSelectedEvent] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPayment, setSelectedPayment] = useState('all')

  const [selectedRegistration, setSelectedRegistration] = useState(null)
  const [editingRegistration, setEditingRegistration] = useState(null)

  const fetchRegistrations = async () => {
    setLoading(true)
    setError('')

    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured. Add your project URL and publishable/anon key to the .env file, then restart the development server.')
      setRegistrations([])
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('event_registrations')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Registration fetch error:', error)
      setError(error.message)
      setRegistrations([])
    } else {
      setRegistrations(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const totalRegistrations = registrations.length

  const totalAttendees = registrations.reduce(
    (total, registration) =>
      total + Number(registration.attendees || 0),
    0
  )

  const registeredEvents = new Set(
    registrations.map((registration) => registration.event_id)
  ).size

  const confirmedRegistrations = registrations.filter(
    (registration) => registration.status === 'confirmed'
  ).length

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((registration) => {
      const matchesEvent =
        selectedEvent === 'all' ||
        registration.event_id === selectedEvent

      const searchTerm = search.toLowerCase()

      const matchesSearch =
        (registration.full_name || '').toLowerCase().includes(searchTerm) ||
        (registration.email || '').toLowerCase().includes(searchTerm) ||
        (registration.phone || '').toLowerCase().includes(searchTerm)

      const matchesStatus = selectedStatus === 'all' || (registration.status || 'pending') === selectedStatus
      const matchesPayment = selectedPayment === 'all' || (registration.payment_status || 'unpaid') === selectedPayment
      return matchesEvent && matchesSearch && matchesStatus && matchesPayment
    })
  }, [registrations, search, selectedEvent, selectedStatus, selectedPayment])

  const exportCSV = () => {
    if (filteredRegistrations.length === 0) {
      alert('There are no registrations to export.')
      return
    }

    const headers = [
      'Full Name',
      'Email',
      'Phone',
      'Event',
      'Attendees',
      'Registration Status',
      'Payment Status',
      'Amount Due',
      'Amount Paid',
      'Currency',
      'Payment Method',
      'Payment Reference',
      'Admin Notes',
      'Message',
      'Registration Date',
    ]

    const escapeCSV = (value) => {
      const text = String(value ?? '')
      return `"${text.replace(/"/g, '""')}"`
    }

    const rows = filteredRegistrations.map((registration) => [
      registration.full_name,
      registration.email,
      registration.phone,
      eventNames[registration.event_id] || registration.event_id,
      registration.attendees,
      registration.status,
      registration.payment_status,
      registration.amount_due,
      registration.amount_paid,
      registration.currency,
      registration.payment_method,
      registration.payment_reference,
      registration.admin_notes,
      registration.message,
      registration.created_at
        ? new Date(registration.created_at).toLocaleString()
        : '',
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(','))
      .join('\n')

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'zuri-event-registrations.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const openEditor = (registration) => {
    setError('')
    setSuccess('')

    setEditingRegistration({
      ...registration,
      status: registration.status || 'pending',
      payment_status: registration.payment_status || 'unpaid',
      admin_notes: registration.admin_notes || '',
      amount_due: registration.amount_due ?? '',
      amount_paid: registration.amount_paid ?? '',
      currency: registration.currency || 'USD',
      payment_method: registration.payment_method || '',
      payment_reference: registration.payment_reference || '',
    })
  }

  const saveRegistration = async () => {
    if (!editingRegistration || !supabase) return

    setSaving(true)
    setError('')
    setSuccess('')

    const { id, status, payment_status, admin_notes, amount_due, amount_paid, currency, payment_method, payment_reference } = editingRegistration

    if (amount_due !== '' && Number(amount_due) < 0) { setError('Amount due cannot be negative.'); setSaving(false); return }
    if (amount_paid !== '' && Number(amount_paid) < 0) { setError('Amount paid cannot be negative.'); setSaving(false); return }

    try {
      const { data, error } = await supabase
        .from('event_registrations')
        .update({
          status,
          payment_status,
          admin_notes,
          amount_due: amount_due === '' ? null : Number(amount_due),
          amount_paid: amount_paid === '' ? 0 : Number(amount_paid),
          currency: currency || 'USD',
          payment_method: payment_method || null,
          payment_reference: payment_reference || null,
          payment_updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      setRegistrations((previous) =>
        previous.map((registration) =>
          registration.id === id ? data : registration
        )
      )

      setEditingRegistration(null)
      setSuccess('Registration updated successfully.')

    } catch (err) {
      console.error('Registration update failed:', err)
      setError(err.message || 'Unable to update registration.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout>

      <main className="admin-page">

        {/* PAGE TITLE */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">

            <div className="bg-green-100 p-3 rounded-xl">
              <ShieldCheck className="text-green-700" size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#123B63]">
                Dashboard
              </h2>

              <p className="text-slate-500 text-sm">
                Welcome, {user?.email}
              </p>
            </div>

          </div>

          <button
            onClick={fetchRegistrations}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#123B63] hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>

        </div>

        {/* FEEDBACK */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-start gap-3">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
            {success}
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <StatCard
            title="Total Registrations"
            value={totalRegistrations}
            icon={<Users size={23} />}
            description="All submitted registrations"
          />

          <StatCard
            title="Total Attendees"
            value={totalAttendees}
            icon={<UserCheck size={23} />}
            description="People registered across events"
          />

          <StatCard
            title="Events With Registrations"
            value={registeredEvents}
            icon={<CalendarDays size={23} />}
            description="Events receiving registrations"
          />

          <StatCard
            title="Confirmed Bookings"
            value={confirmedRegistrations}
            icon={<ShieldCheck size={23} />}
            description="Registrations confirmed by admin"
          />

        </div>

        {/* REGISTRATION MANAGEMENT */}
        <section id="registrations" className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-slate-200">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

              <div>
                <h3 className="text-xl font-bold text-[#123B63]">
                  Event Registrations
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  View and manage your event participants.
                </p>
              </div>

              <button
                onClick={exportCSV}
                disabled={filteredRegistrations.length === 0}
                className="flex items-center justify-center gap-2 bg-[#123B63] hover:bg-[#092A46] disabled:opacity-50 text-white px-5 py-3 rounded-lg text-sm font-semibold"
              >
                <Download size={17} />
                Export CSV
              </button>

            </div>

            {/* SEARCH AND FILTER */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email or phone..."
                  className="w-full border border-slate-200 rounded-lg pl-11 pr-4 py-3 text-sm outline-none focus:border-[#123B63]"
                />
              </div>

              <select
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#123B63] bg-white"
              >
                <option value="all">All Events</option>

                {Object.entries(eventNames).map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}

              </select>

              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm bg-white">
                <option value="all">All registration statuses</option>
                {registrationStatuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>

              <select value={selectedPayment} onChange={(e) => setSelectedPayment(e.target.value)} className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm bg-white">
                <option value="all">All payment statuses</option>
                {paymentStatuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>

            </div>

          </div>

          {/* REGISTRATION TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">Participant</th>
                  <th className="px-6 py-4">Event</th>
                  <th className="px-6 py-4">Attendees</th>
                  <th className="px-6 py-4">Registration</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Amount paid</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {loading ? (

                  <tr>
                    <td colSpan="8" className="text-center py-12 text-slate-500">
                      Loading registrations...
                    </td>
                  </tr>

                ) : filteredRegistrations.length === 0 ? (

                  <tr>
                    <td colSpan="8" className="text-center py-12 text-slate-500">
                      No registrations found.
                    </td>
                  </tr>

                ) : (

                  filteredRegistrations.map((registration) => (

                    <tr
                      key={registration.id}
                      className="hover:bg-slate-50 transition"
                    >

                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800">
                          {registration.full_name}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          {registration.email}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-slate-700">
                        {eventNames[registration.event_id] ||
                          registration.event_id}
                      </td>

                      <td className="px-6 py-4">
                        <span className="bg-sky-50 text-[#123B63] px-3 py-1 rounded-full font-semibold">
                          {registration.attendees}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge
                          value={registration.status || 'pending'}
                          type="registration"
                        />
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge
                          value={registration.payment_status || 'unpaid'}
                          type="payment"
                        />
                      </td>

                      <td className="px-6 py-4 text-slate-700 whitespace-nowrap">
                        {registration.amount_paid != null ? `${registration.currency || 'USD'} ${Number(registration.amount_paid).toFixed(2)}` : '—'}
                      </td>

                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                        {formatDate(registration.created_at)}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => setSelectedRegistration(registration)}
                            title="View details"
                            className="text-[#123B63] hover:text-sky-700"
                          >
                            <Eye size={18} />
                          </button>

                          <button
                            onClick={() => openEditor(registration)}
                            title="Edit registration"
                            className="text-green-700 hover:text-green-900"
                          >
                            <Pencil size={18} />
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

          <div className="px-6 py-4 border-t border-slate-100 text-sm text-slate-500">
            Showing {filteredRegistrations.length} of {totalRegistrations} registrations
          </div>

        </section>

      </main>

      {/* VIEW REGISTRATION MODAL */}
      {selectedRegistration && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

            <div className="p-6 border-b border-slate-200 flex items-center justify-between">

              <h3 className="text-xl font-bold text-[#123B63]">
                Registration Details
              </h3>

              <button
                onClick={() => setSelectedRegistration(null)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-6 space-y-5">

              <DetailRow
                icon={<Users size={19} />}
                label="Full Name"
                value={selectedRegistration.full_name}
              />

              <DetailRow
                icon={<Mail size={19} />}
                label="Email Address"
                value={selectedRegistration.email}
              />

              <DetailRow
                icon={<Phone size={19} />}
                label="Phone Number"
                value={selectedRegistration.phone}
              />

              <DetailRow
                icon={<CalendarDays size={19} />}
                label="Event"
                value={
                  eventNames[selectedRegistration.event_id] ||
                  selectedRegistration.event_id
                }
              />

              <DetailRow
                icon={<UserCheck size={19} />}
                label="Number of Attendees"
                value={selectedRegistration.attendees}
              />

              <DetailRow
                icon={<Clock size={19} />}
                label="Registration Date"
                value={formatDate(selectedRegistration.created_at)}
              />

              <DetailRow
                icon={<ShieldCheck size={19} />}
                label="Registration Status"
                value={selectedRegistration.status || 'pending'}
              />

              <DetailRow
                icon={<ShieldCheck size={19} />}
                label="Payment Status"
                value={selectedRegistration.payment_status || 'unpaid'}
              />

              <DetailRow icon={<ShieldCheck size={19} />} label="Amount Due" value={selectedRegistration.amount_due == null ? 'Not recorded' : `${selectedRegistration.currency || 'USD'} ${Number(selectedRegistration.amount_due).toFixed(2)}`} />
              <DetailRow icon={<ShieldCheck size={19} />} label="Amount Paid" value={`${selectedRegistration.currency || 'USD'} ${Number(selectedRegistration.amount_paid || 0).toFixed(2)}`} />
              <DetailRow icon={<ShieldCheck size={19} />} label="Payment Method" value={selectedRegistration.payment_method || 'Not recorded'} />
              <DetailRow icon={<ShieldCheck size={19} />} label="Payment Reference" value={selectedRegistration.payment_reference || 'Not recorded'} />

              <div className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-[#123B63] font-semibold mb-2">
                  <MessageSquare size={18} />
                  Customer Message
                </div>

                <p className="text-sm text-slate-600 whitespace-pre-wrap">
                  {selectedRegistration.message || 'No additional message.'}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-sm font-semibold text-[#123B63] mb-2">
                  Administrator Notes
                </p>

                <p className="text-sm text-slate-600 whitespace-pre-wrap">
                  {selectedRegistration.admin_notes || 'No notes added.'}
                </p>
              </div>

            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">

              <button
                onClick={() => {
                  const registration = selectedRegistration
                  setSelectedRegistration(null)
                  openEditor(registration)
                }}
                className="flex-1 bg-[#123B63] hover:bg-[#092A46] text-white font-semibold py-3 rounded-lg"
              >
                Edit Registration
              </button>

              <button
                onClick={() => setSelectedRegistration(null)}
                className="px-5 border border-slate-200 rounded-lg font-semibold"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

      {/* EDIT REGISTRATION MODAL */}
      {editingRegistration && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

            <div className="p-6 border-b border-slate-200 flex items-center justify-between">

              <div>
                <h3 className="text-xl font-bold text-[#123B63]">
                  Manage Registration
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {editingRegistration.full_name}
                </p>
              </div>

              <button
                onClick={() => setEditingRegistration(null)}
                disabled={saving}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-6 space-y-6">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Registration Status
                </label>

                <select
                  value={editingRegistration.status}
                  onChange={(e) =>
                    setEditingRegistration({
                      ...editingRegistration,
                      status: e.target.value,
                    })
                  }
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-[#123B63]"
                >
                  {registrationStatuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Payment Status
                </label>

                <select
                  value={editingRegistration.payment_status}
                  onChange={(e) =>
                    setEditingRegistration({
                      ...editingRegistration,
                      payment_status: e.target.value,
                    })
                  }
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-[#123B63]"
                >
                  {paymentStatuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-sm font-semibold text-slate-700">Amount due
                  <input type="number" min="0" step="0.01" value={editingRegistration.amount_due} onChange={(e) => setEditingRegistration({ ...editingRegistration, amount_due: e.target.value })} placeholder="Not set" className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-3 font-normal" />
                </label>
                <label className="block text-sm font-semibold text-slate-700">Amount paid
                  <input type="number" min="0" step="0.01" value={editingRegistration.amount_paid} onChange={(e) => setEditingRegistration({ ...editingRegistration, amount_paid: e.target.value })} className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-3 font-normal" />
                </label>
                <label className="block text-sm font-semibold text-slate-700">Currency
                  <select value={editingRegistration.currency} onChange={(e) => setEditingRegistration({ ...editingRegistration, currency: e.target.value })} className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-3 font-normal"><option value="USD">USD</option><option value="ZWG">ZWG</option><option value="ZAR">ZAR</option><option value="Other">Other</option></select>
                </label>
                <label className="block text-sm font-semibold text-slate-700">Payment method
                  <select value={editingRegistration.payment_method} onChange={(e) => setEditingRegistration({ ...editingRegistration, payment_method: e.target.value })} className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-3 font-normal"><option value="">Not recorded</option><option value="Cash">Cash</option><option value="Bank transfer">Bank transfer</option><option value="Mobile money">Mobile money</option><option value="Card">Card</option><option value="Other">Other</option></select>
                </label>
                <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">Payment reference
                  <input value={editingRegistration.payment_reference} onChange={(e) => setEditingRegistration({ ...editingRegistration, payment_reference: e.target.value })} placeholder="Receipt / transaction reference" className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-3 font-normal" />
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Administrator Notes
                </label>

                <textarea
                  rows="5"
                  value={editingRegistration.admin_notes}
                  onChange={(e) =>
                    setEditingRegistration({
                      ...editingRegistration,
                      admin_notes: e.target.value,
                    })
                  }
                  placeholder="Record payment details, customer follow-ups, special requests..."
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-[#123B63] resize-y"
                />
              </div>

            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">

              <button
                onClick={saveRegistration}
                disabled={saving}
                className="flex-1 bg-[#123B63] hover:bg-[#092A46] disabled:opacity-50 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                onClick={() => setEditingRegistration(null)}
                disabled={saving}
                className="px-5 border border-slate-200 rounded-lg font-semibold disabled:opacity-50"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </AdminLayout>
  )
}

function StatCard({ title, value, icon, description }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500 font-medium">
            {title}
          </p>

          <h3 className="text-3xl font-extrabold text-[#123B63] mt-2">
            {value}
          </h3>
        </div>

        <div className="bg-sky-50 text-[#123B63] p-3 rounded-xl">
          {icon}
        </div>

      </div>

      <p className="text-xs text-slate-400 mt-4">
        {description}
      </p>

    </div>
  )
}

function StatusBadge({ value, type }) {
  const labels = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    cancelled: 'Cancelled',
    unpaid: 'Unpaid',
    deposit_paid: 'Deposit Paid',
    partially_paid: 'Partially Paid',
    fully_paid: 'Fully Paid',
    refunded: 'Refunded',
  }

  const styles = {
    pending: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700',
    unpaid: 'bg-red-50 text-red-700',
    deposit_paid: 'bg-amber-50 text-amber-700',
    partially_paid: 'bg-amber-50 text-amber-700',
    fully_paid: 'bg-green-50 text-green-700',
    refunded: 'bg-slate-100 text-slate-700',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${styles[value] || 'bg-slate-100 text-slate-600'}`}>
      {labels[value] || value || (type === 'payment' ? 'Unpaid' : 'Pending')}
    </span>
  )
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">

      <div className="text-[#123B63] mt-1">
        {icon}
      </div>

      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wide">
          {label}
        </p>

        <p className="text-sm font-semibold text-slate-700 mt-1 break-all">
          {value || 'Not provided'}
        </p>
      </div>

    </div>
  )
}

function formatDate(date) {
  if (!date) return 'N/A'

  return new Date(date).toLocaleString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default AdminDashboard