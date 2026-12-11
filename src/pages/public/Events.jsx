import { useEffect, useState } from 'react'
import { getAdventures } from '../../services/admin/adventureService'

import {
  CalendarDays,
  MapPin,
  Users,
  ArrowUpRight,
  Bell,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let active = true
    getAdventures({ includeDrafts: false })
      .then(rows => { if (active) setEvents(rows) })
      .catch(error => {
        console.error('Could not load published adventures:', error)
        if (active) { setEvents([]); setLoadError(true) }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="bg-[#092A46] py-24 md:py-32 px-6 md:px-8">

        <div className="max-w-7xl mx-auto">

          <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
            Life Happens Out There
          </span>

          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-6 max-w-4xl">
            More experiences.
            <span className="text-[#A8DDF5]"> More connections.</span>
          </h1>

          <p className="text-blue-100/75 text-lg md:text-xl leading-relaxed mt-7 max-w-2xl">
            Discover upcoming Zuri adventures, community gatherings
            and experiences designed to bring people together.
          </p>

        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="py-16 md:py-20 px-6 md:px-8">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              What's Happening
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold mt-5 leading-tight">
              Every event is a new opportunity.
            </h2>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed">
            From exciting group adventures to relaxed community
            meetups, Zuri creates opportunities to meet people,
            explore places and make memories together.
          </p>

        </div>

      </section>

      {/* EVENTS LIST */}
      <section className="bg-[#F5FAFD] py-20 md:py-24 px-6 md:px-8">

        <div className="max-w-7xl mx-auto">

          <div className="mb-12">
            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Mark Your Calendar
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold mt-5">
              Upcoming Adventures
            </h2>

            <p className="text-slate-500 mt-5 max-w-2xl leading-relaxed">
              Find an upcoming experience and get ready to make
              memories with the Zuri community.
            </p>
          </div>

          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center text-slate-500">
              Loading published adventures...
            </div>
          ) : events.length > 0 ? (

            <div className="zuri-carousel zuri-carousel--events">

              {events.map((event) => (

                <article
                  key={event.id}
                  className="zuri-carousel__item group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
                >

                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#D9F0FB] to-[#A8DDF5] sm:aspect-[16/9]">
                    <div className="absolute inset-0 flex items-center justify-center text-[#123B63]">
                      <span className="text-sm font-bold tracking-wide">ZURI ADVENTURE</span>
                    </div>
                    {event.image && (
                      <img
                        src={event.image}
                        alt={`${event.destination || event.location || ''} - ${event.title}`}
                        loading="lazy"
                        onError={(error) => { error.currentTarget.style.display = 'none' }}
                        className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#123B63]">
                      {event.category || 'Zuri Adventure'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">

                    <span className="hidden">
                      {event.category}
                    </span>

                    <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#123B63] sm:text-2xl">
                      {event.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {event.description}
                    </p>

                    <div className="mt-5 space-y-3 text-sm text-slate-500">

                      <div className="flex items-center gap-3">
                        <CalendarDays size={17} className="text-[#FF914D]" />
                        {event.date}
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin size={17} className="text-[#FF914D]" />
                        {event.location || event.destination || 'Location to be announced'}
                      </div>

                      <div className="flex items-center gap-3">
                        <Users size={17} className="text-[#FF914D]" />
                        {event.availability}
                      </div>

                    </div>

                    <Link
                      to={`/events/${event.id}`}
                      className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#123B63] py-3.5 font-bold text-white transition hover:bg-[#092A46]"
                    >
                      View Event Details
                      <ArrowUpRight size={18} />
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="bg-white border border-blue-100 rounded-3xl px-6 py-16 md:py-20 text-center">

              <div className="w-16 h-16 bg-[#EAF7FD] rounded-full flex items-center justify-center mx-auto mb-6">
                <CalendarDays size={30} className="text-[#123B63]" />
              </div>

              <h3 className="text-[#123B63] text-2xl md:text-3xl font-bold">
                {loadError ? 'Adventures are temporarily unavailable.' : 'Something exciting is coming.'}
              </h3>

              <p className="text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
                {loadError ? 'We could not load published adventures right now. Please try again shortly.' : "We're preparing more opportunities for the community to connect, explore and experience new adventures. Check back soon for upcoming events."}
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-7 py-4 rounded-full font-bold mt-8 transition"
              >
                Express Your Interest
                <ArrowUpRight size={19} />
              </Link>

            </div>

          )}

        </div>

      </section>

      {/* COMMUNITY SECTION */}
      <section className="py-20 md:py-24 px-6 md:px-8">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Be Part of It
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold mt-5 leading-tight">
              Don't just hear about the memories. Make them.
            </h2>

            <p className="text-slate-500 leading-relaxed mt-6">
              Join a community of young people who believe life
              should be experienced. Your next connection or
              unforgettable adventure could start here.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[#123B63] font-bold mt-8 hover:text-[#FF914D] transition"
            >
              Discover the Zuri community
              <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="bg-[#EAF7FD] rounded-3xl p-8 md:p-12">

            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-7">
              <Bell size={30} className="text-[#123B63]" />
            </div>

            <h3 className="text-[#123B63] text-2xl font-extrabold">
              Want to hear about upcoming events?
            </h3>

            <p className="text-slate-500 leading-relaxed mt-4">
              Get in touch with the Zuri team and let us know
              you'd like to hear about upcoming adventures.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#123B63] hover:bg-[#092A46] text-white px-7 py-4 rounded-full font-bold mt-7 transition"
            >
              Contact Zuri
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Events