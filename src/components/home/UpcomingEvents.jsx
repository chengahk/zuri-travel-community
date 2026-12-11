import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Compass,
} from 'lucide-react'
import { getAdventures } from '../../services/admin/adventureService'

function UpcomingEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let active = true

    getAdventures({ includeDrafts: false })
      .then((rows) => {
        if (active) setEvents(rows)
      })
      .catch((error) => {
        console.error('Could not load published Zuri adventures:', error)
        if (active) {
          setEvents([])
          setLoadError(true)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  const displayDate = (event) =>
    event.date || event.month || event.start_date || 'Date to be announced'

  const displayLocation = (event) =>
    event.destination || event.location || 'Location to be announced'

  return (
    <section className="bg-white py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-[#FF914D] font-bold uppercase tracking-[2px] text-xs md:text-sm">
              Make Your Next Move
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#123B63] mt-4 leading-tight">
              Adventures Worth
              <span className="text-[#FF914D]"> Looking Forward To.</span>
            </h2>
            <p className="text-slate-500 mt-5 leading-relaxed max-w-xl">
              Find your next escape, meet new people and be part of
              experiences that make life more memorable.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-[#123B63] font-bold text-sm hover:text-[#FF914D] transition"
          >
            View All Events <ArrowUpRight size={19} />
          </Link>
        </div>

        {loading ? (
          <div className="bg-[#F5FAFD] rounded-3xl px-6 py-16 text-center text-slate-500">
            Loading upcoming adventures...
          </div>
        ) : events.length > 0 ? (
          <div className="zuri-carousel zuri-carousel--events">
            {events.slice(0, 3).map((event) => (
              <article
                key={event.id}
                className="zuri-carousel__item group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#D9F0FB] to-[#A8DDF5] sm:aspect-[16/9]">
                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(event) => { event.currentTarget.style.display = 'none' }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-[#123B63]">
                      <Compass size={40} />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-white text-[#123B63] px-4 py-2 rounded-full text-xs font-bold">
                    {event.availability || 'Published'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 sm:text-sm">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} className="text-[#FF914D]" />
                      {displayDate(event)}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={15} className="text-[#FF914D]" />
                      {displayLocation(event)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#123B63] sm:text-2xl">
                    {event.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {event.description}
                  </p>
                  <Link
                    to={`/events/${event.id}`}
                    className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-extrabold text-[#123B63] transition hover:text-[#FF914D]"
                  >
                    View Event Details <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F5FAFD] rounded-3xl px-6 py-16 md:py-20 text-center border border-[#EAF7FD]">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <CalendarDays size={30} className="text-[#123B63]" />
            </div>
            <span className="block text-[#FF914D] uppercase tracking-widest text-xs font-bold mt-7">
              {loadError ? 'Adventures temporarily unavailable' : 'Something Exciting Is Coming'}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#123B63] mt-3">
              Your Next Adventure Awaits.
            </h3>
            <p className="text-slate-500 max-w-lg mx-auto mt-4 leading-relaxed">
              {loadError
                ? 'We could not load published adventures right now. Please try again shortly.'
                : "We're preparing more exciting community experiences. Check back soon to discover where our next adventure will take us."}
            </p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 mt-8 bg-[#123B63] hover:bg-[#092A46] text-white px-7 py-3.5 rounded-full font-bold text-sm transition"
            >
              Explore Our Events <ArrowUpRight size={18} />
            </Link>
          </div>
        )}

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#EAF7FD] flex items-center justify-center">
              <Compass size={21} className="text-[#123B63]" />
            </div>
            <p className="text-sm text-slate-500">
              Every adventure starts with a decision to explore.
            </p>
          </div>
          <Link
            to="/contact"
            className="text-[#123B63] font-bold text-sm hover:text-[#FF914D] transition"
          >
            Want to know more about Zuri? →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default UpcomingEvents
