import { ArrowUpRight, MessageCircle, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'

function Testimonials() {
  const stories = []

  return (
    <section className="bg-[#F5FAFD] py-20 md:py-28 px-6 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">

          <div>
            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Community Experiences
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[#123B63] mt-4 leading-tight">
              The stories make
              <br />
              the journey special.
            </h2>
          </div>

          <p className="text-slate-600 leading-relaxed max-w-md">
            Every adventure creates a story. Every connection becomes
            a memory. Here's where our community gets to share theirs.
          </p>

        </div>

        {/* STORIES */}
        {stories.length > 0 ? (

          <div className="grid md:grid-cols-3 gap-8">

            {stories.map((story) => (

              <article
                key={story.id}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <Quote className="text-[#FF914D] mb-5" size={30} />

                <p className="text-slate-600 leading-relaxed">
                  {story.message}
                </p>

                <div className="mt-7">
                  <h3 className="font-bold text-[#123B63]">
                    {story.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {story.trip}
                  </p>
                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="bg-white rounded-3xl border border-blue-100 p-10 md:p-16 text-center">

            <div className="w-16 h-16 rounded-full bg-[#EAF7FD] flex items-center justify-center mx-auto mb-6">
              <MessageCircle size={30} className="text-[#123B63]" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-[#123B63]">
              Your story belongs here.
            </h3>

            <p className="text-slate-500 max-w-lg mx-auto mt-4 leading-relaxed">
              We're making room for the memories, friendships and
              experiences that make Zuri special. Soon, you'll be able
              to share your own adventure with the community.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-7 py-4 rounded-full font-bold transition"
            >
              Share Your Experience
              <ArrowUpRight size={19} />
            </Link>

          </div>

        )}

      </div>

    </section>
  )
}

export default Testimonials