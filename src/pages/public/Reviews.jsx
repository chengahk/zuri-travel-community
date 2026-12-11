import { Link } from 'react-router-dom'
import { MessageCircle, ArrowUpRight, Camera } from 'lucide-react'

function Reviews() {
  return (
    <div className="bg-white">
      <section className="bg-[#092A46] px-6 py-24 text-white md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-[#FF914D]">Community voices</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">Every adventure deserves <span className="text-[#A8DDF5]">a story.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-blue-100/80">This is where we'll share genuine feedback and stories from people who have travelled with Zuri.</p>
        </div>
      </section>
      <section className="px-6 py-20 md:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-blue-100 bg-[#F5FAFD] px-7 py-14 text-center md:px-12">
          <MessageCircle className="mx-auto text-[#FF914D]" size={42} />
          <h2 className="mt-6 text-2xl font-extrabold text-[#123B63] md:text-3xl">The first stories are still being written.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-600">We won't publish made-up reviews. Once Zuri adventures take place, this page will feature real feedback shared by community members.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/events" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF914D] px-7 py-3.5 font-bold text-[#092A46]">Explore adventures <ArrowUpRight size={18} /></Link>
            <Link to="/gallery" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123B63] px-7 py-3.5 font-bold text-[#123B63]"><Camera size={18} /> View memories</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Reviews
