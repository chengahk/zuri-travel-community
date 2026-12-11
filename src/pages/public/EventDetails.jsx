import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import {
  CalendarDays,
  MapPin,
  Users,
  Clock,
  ArrowLeft,
  CheckCircle,
  ArrowUpRight,
} from 'lucide-react'

import { getAdventures } from '../../services/admin/adventureService'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import BrandLogo from '../../components/branding/BrandLogo'

function EventDetails() {
  const { id } = useParams()

  const [event, setEvent] = useState(null)
  const [eventLoading, setEventLoading] = useState(true)

  useEffect(() => {
    let active = true
    setEvent(null)
    setEventLoading(true)
    getAdventures({ includeDrafts: false })
      .then(rows => {
        if (active) setEvent(rows.find(item => item.id === id) || null)
      })
      .catch(error => {
        console.error('Could not load adventure details:', error)
        if (active) setEvent(null)
      })
      .finally(() => { if (active) setEventLoading(false) })
    return () => { active = false }
  }, [id])

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    attendees: '1',
    message: '',
    acceptedTerms: false,
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [imageFailed, setImageFailed] = useState(false)

  if (eventLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 text-slate-500">
        Loading adventure...
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-extrabold text-[#123B63]">
          Adventure not found.
        </h1>

        <p className="text-slate-500 mt-4">
          We couldn't find the event you're looking for.
        </p>

        <Link
          to="/events"
          className="mt-7 bg-[#123B63] text-white px-7 py-3 rounded-full hover:bg-[#0b2c4b] transition"
        >
          Back to Events
        </Link>
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    setSubmissionError('')

    if (!isSupabaseConfigured || !supabase) {
      setSubmissionError('Online registration is temporarily unavailable because the website backend has not been configured. Please contact Zuri through our social channels. Your details have not been submitted.')
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase
        .from('event_registrations')
        .insert({
          event_id: event.id,
          full_name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          attendees: Number(formData.attendees),
          message: formData.message.trim() || null,
          accepted_terms: formData.acceptedTerms,
        })

      if (error) {
        throw error
      }

      setSubmitted(true)
    } catch (error) {
      console.error('Registration error:', error)

      setSubmissionError(
        error.message || 'Registration failed. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // SUCCESS CONFIRMATION
  if (submitted) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center px-6 py-20 bg-[#F5FAFD]">
        <div className="bg-white max-w-xl w-full rounded-3xl p-8 md:p-12 text-center shadow-sm border border-sky-100">
          <BrandLogo className="items-center mb-8" />
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={42} className="text-green-600" />
          </div>

          <h1 className="text-[#123B63] text-3xl font-extrabold mt-7">
            Interest recorded!
          </h1>

          <p className="text-slate-500 leading-relaxed mt-5">
            Thank you, {formData.fullName}. Your interest in
            {` ${event.title}`} has been successfully submitted.
          </p>

          <p className="text-sm text-slate-500 mt-4">
            The Zuri team can now follow up with you regarding this adventure.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#123B63]">
            <span className="h-2 w-2 rounded-full bg-[#FF914D]" /> Your next adventure starts here
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 bg-[#123B63] text-white px-7 py-4 rounded-full mt-8 font-bold hover:bg-[#0b2c4b] transition"
          >
            Explore More Events
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div className="bg-white">

      {/* EVENT HERO */}
      <section className="relative min-h-[480px] md:min-h-[580px] flex items-end overflow-hidden bg-[#092A46]">

        {/* EVENT IMAGE */}
        {!imageFailed && event.image && (
          <img
            src={event.image}
            alt={`${event.destination} - ${event.title}`}
            onError={() => setImageFailed(true)}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#092A46] via-[#092A46]/65 to-[#092A46]/20" />

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-8 pt-28 pb-14 md:pb-20">

          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition mb-10"
          >
            <ArrowLeft size={18} />
            All Events
          </Link>

          <div className="max-w-4xl">

            <span className="inline-block bg-[#FF914D] text-[#092A46] uppercase tracking-widest text-xs md:text-sm font-extrabold px-4 py-2 rounded-full">
              {event.category || 'Zuri Adventure'}
            </span>

            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mt-6 leading-tight">
              {event.title}
            </h1>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-7 text-white/90 mt-7">

              <span className="flex items-center gap-2">
                <MapPin size={19} className="text-[#FF914D] shrink-0" />
                {event.location}
              </span>

              <span className="flex items-center gap-2">
                <CalendarDays size={19} className="text-[#FF914D] shrink-0" />
                {event.date}
              </span>

            </div>

            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-7 py-4 rounded-full font-bold mt-9 transition"
            >
              Register Your Interest
              <ArrowUpRight size={19} />
            </a>

          </div>

        </div>
      </section>


      {/* EVENT INFORMATION */}
      <section className="py-16 md:py-24 px-6 md:px-8 bg-white">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 lg:gap-16">

          {/* MAIN INFORMATION */}
          <div className="lg:col-span-2">

            <span className="text-[#FF914D] uppercase tracking-widest text-sm font-bold">
              About This Adventure
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-4xl font-extrabold mt-4 leading-tight">
              Experience {event.destination}.
            </h2>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed mt-6">
              {event.description}
            </p>


            {/* EVENT DETAILS */}
            <div className="grid sm:grid-cols-2 gap-5 mt-10">

              <div className="bg-[#F5FAFD] rounded-2xl p-6 border border-blue-50 hover:shadow-sm transition">
                <CalendarDays className="text-[#FF914D]" size={26} />

                <p className="text-slate-400 text-sm mt-4">
                  Event Period
                </p>

                <h3 className="text-[#123B63] font-bold mt-1">
                  {event.date}
                </h3>
              </div>

              <div className="bg-[#F5FAFD] rounded-2xl p-6 border border-blue-50 hover:shadow-sm transition">
                <Clock className="text-[#FF914D]" size={26} />

                <p className="text-slate-400 text-sm mt-4">
                  Duration
                </p>

                <h3 className="text-[#123B63] font-bold mt-1">
                  {event.duration}
                </h3>
              </div>

              <div className="bg-[#F5FAFD] rounded-2xl p-6 border border-blue-50 hover:shadow-sm transition">
                <MapPin className="text-[#FF914D]" size={26} />

                <p className="text-slate-400 text-sm mt-4">
                  Destination
                </p>

                <h3 className="text-[#123B63] font-bold mt-1">
                  {event.destination}
                </h3>
              </div>

              <div className="bg-[#F5FAFD] rounded-2xl p-6 border border-blue-50 hover:shadow-sm transition">
                <Users className="text-[#FF914D]" size={26} />

                <p className="text-slate-400 text-sm mt-4">
                  Availability
                </p>

                <h3 className="text-[#123B63] font-bold mt-1">
                  {event.availability || 'Registration details coming soon'}
                </h3>
              </div>

            </div>


            {/* ADDITIONAL INFORMATION */}
            <div className="mt-12 md:mt-16 border-t border-slate-100 pt-10">

              <span className="text-[#FF914D] uppercase tracking-widest text-sm font-bold">
                Planning Your Trip
              </span>

              <h3 className="text-[#123B63] text-2xl md:text-3xl font-bold mt-3">
                More details coming soon
              </h3>

              <p className="text-slate-500 leading-relaxed mt-4">
                Specific departure dates, pricing, accommodation,
                transport arrangements and activity schedules will
                be published once confirmed by the Zuri team.
              </p>

              <p className="text-slate-500 leading-relaxed mt-4">
                In the meantime, you can register your interest.
                Our team will be able to follow up with you when
                more information becomes available.
              </p>

            </div>

          </div>


          {/* REGISTRATION FORM */}
          <div id="register" className="scroll-mt-24">

            <div className="bg-white border border-blue-100 rounded-3xl p-6 md:p-7 shadow-lg lg:sticky lg:top-24">

              <span className="text-[#FF914D] uppercase tracking-widest text-xs font-bold">
                Join The Adventure
              </span>

              <h2 className="text-[#123B63] text-2xl font-extrabold mt-3">
                Register Your Interest
              </h2>

              <p className="text-slate-500 text-sm leading-relaxed mt-3">
                Leave your details and let the Zuri team know
                you're interested in this adventure.
              </p>


              <form onSubmit={handleSubmit} className="mt-7 space-y-5">

                {/* ERROR MESSAGE */}
                {submissionError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
                    {submissionError}
                  </div>
                )}


                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#123B63] mb-2"
                  >
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>


                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#123B63] mb-2"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>


                {/* PHONE */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#123B63] mb-2"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    placeholder="Your phone number"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>


                {/* ATTENDEES */}
                <div>
                  <label
                    htmlFor="attendees"
                    className="block text-sm font-semibold text-[#123B63] mb-2"
                  >
                    Number of Attendees
                  </label>

                  <select
                    id="attendees"
                    name="attendees"
                    value={formData.attendees}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-blue-100 transition"
                  >
                    {[1, 2, 3, 4, 5].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? 'Person' : 'People'}
                      </option>
                    ))}
                  </select>
                </div>


                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#123B63] mb-2"
                  >
                    Additional Message (Optional)
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Anything you'd like us to know?"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#123B63] focus:ring-2 focus:ring-blue-100 resize-none transition"
                  />
                </div>


                {/* TERMS */}
                <label className="flex items-start gap-3 text-sm text-slate-500 leading-relaxed">

                  <input
                    type="checkbox"
                    name="acceptedTerms"
                    checked={formData.acceptedTerms}
                    onChange={handleChange}
                    required
                    className="mt-1 accent-[#123B63] shrink-0"
                  />

                  <span>
                    I agree to be contacted by Zuri Travel Community
                    regarding this event and acknowledge the event
                    information provided.
                  </span>

                </label>


                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#FF914D] hover:bg-[#ed7c37] disabled:opacity-60 disabled:cursor-not-allowed text-[#092A46] py-4 rounded-full font-bold transition"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Interest'}
                </button>

              </form>

              <p className="text-xs text-slate-400 text-center leading-relaxed mt-5">
                Submitting this form does not confirm a booking.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default EventDetails
