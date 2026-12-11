import {
  MapPin,
  CalendarDays,
  Users,
  ArrowUpRight,
  Compass,
  MessageCircle,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function Packages() {
  // Add confirmed Zuri travel packages here when available.
  const packages = []

  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="relative bg-[#092A46] py-24 md:py-32 px-6 md:px-8 overflow-hidden">

        <div className="max-w-7xl mx-auto relative z-10">

          <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
            Explore With Zuri
          </span>

          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-6 max-w-4xl">
            Your next adventure
            <span className="text-[#A8DDF5]"> is waiting.</span>
          </h1>

          <p className="text-blue-100/75 text-lg md:text-xl leading-relaxed mt-7 max-w-2xl">
            Discover new destinations, meet amazing people and
            experience unforgettable moments with the Zuri community.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-8 py-4 rounded-full font-bold mt-9 transition"
          >
            Plan Your Adventure
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </section>


      {/* INTRODUCTION */}
      <section className="py-16 md:py-20 px-6 md:px-8">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Find Your Experience
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-4xl font-extrabold mt-5 leading-tight">
              More than a trip.
              <br />
              An experience worth sharing.
            </h2>

          </div>

          <p className="text-slate-600 leading-relaxed text-lg">
            Whether you're looking for a weekend escape, an exciting
            group adventure or an opportunity to discover somewhere
            new, Zuri is about making the journey as memorable as
            the destination.
          </p>

        </div>

      </section>


      {/* PACKAGES */}
      <section className="bg-[#F5FAFD] py-20 md:py-24 px-6 md:px-8">

        <div className="max-w-7xl mx-auto">

          <div className="mb-12">

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Travel Opportunities
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold mt-5">
              Explore our adventures.
            </h2>

            <p className="text-slate-500 mt-5 max-w-2xl leading-relaxed">
              Find an adventure that matches your interests and
              discover what's possible when you travel together.
            </p>

          </div>


          {packages.length > 0 ? (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {packages.map((item) => (

                <article
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
                >

                  <img
                    src={item.image}
                    alt={item.destination}
                    className="w-full h-60 object-cover"
                  />

                  <div className="p-7">

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={16} />
                      {item.destination}
                    </div>

                    <h3 className="text-[#123B63] text-2xl font-bold mt-3">
                      {item.name}
                    </h3>

                    <p className="text-slate-500 text-sm leading-relaxed mt-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-6 text-sm text-slate-500">

                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {item.duration}
                      </span>

                      <span className="flex items-center gap-2">
                        <Users size={16} />
                        {item.groupSize}
                      </span>

                    </div>

                    <div className="border-t border-slate-100 mt-6 pt-6 flex items-center justify-between">

                      <div>
                        <p className="text-xs text-slate-400">
                          Starting from
                        </p>

                        <p className="text-[#123B63] font-extrabold text-xl">
                          {item.price}
                        </p>
                      </div>

                      <Link
                        to={`/contact?package=${encodeURIComponent(item.name)}`}
                        className="bg-[#123B63] hover:bg-[#092A46] text-white p-3 rounded-full transition"
                        aria-label={`Enquire about ${item.name}`}
                      >
                        <ArrowUpRight size={20} />
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="bg-white border border-blue-100 rounded-3xl px-6 py-16 md:py-20 text-center">

              <div className="w-16 h-16 bg-[#EAF7FD] rounded-full flex items-center justify-center mx-auto mb-6">
                <Compass size={30} className="text-[#123B63]" />
              </div>

              <h3 className="text-[#123B63] text-2xl md:text-3xl font-bold">
                New adventures are on the horizon.
              </h3>

              <p className="text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
                We're preparing experiences worth looking forward to.
                Get in touch with us to express your interest in
                upcoming Zuri adventures.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-7 py-4 rounded-full font-bold mt-8 transition"
              >
                Register Your Interest
                <ArrowUpRight size={19} />
              </Link>

            </div>

          )}

        </div>

      </section>


      {/* CUSTOM EXPERIENCE */}
      <section className="py-20 md:py-24 px-6 md:px-8">

        <div className="max-w-7xl mx-auto">

          <div className="bg-[#092A46] rounded-3xl p-8 md:p-16 grid md:grid-cols-2 gap-10 items-center">

            <div>

              <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
                Something Different?
              </span>

              <h2 className="text-white text-3xl md:text-5xl font-extrabold mt-5 leading-tight">
                Have a destination in mind?
              </h2>

              <p className="text-blue-100/75 leading-relaxed mt-6">
                Tell us where you'd love to go. Share your ideas
                with the Zuri team and let's explore the possibilities
                together.
              </p>

            </div>

            <div className="flex flex-col items-start md:items-end justify-center">

              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <MessageCircle size={32} className="text-[#A8DDF5]" />
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-8 py-4 rounded-full font-bold transition"
              >
                Suggest an Adventure
                <ArrowUpRight size={19} />
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#EAF7FD] py-16 px-6 md:px-8">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-[#123B63] text-3xl md:text-4xl font-extrabold">
            The best memories are made together.
          </h2>

          <p className="text-slate-500 mt-5">
            Become part of a community that believes there's more
            to travel than simply getting somewhere.
          </p>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-[#123B63] font-bold mt-7 hover:text-[#FF914D] transition"
          >
            Discover the Zuri story
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Packages