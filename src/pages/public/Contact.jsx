import { ArrowUpRight, Camera, Music2, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

function Contact() {
  return (
    <div className="bg-white">
      <section className="bg-[#092A46] px-6 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#FF914D]">Get in touch</span>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Have a question about your next <span className="text-[#A8DDF5]">adventure?</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-blue-100/80">
            Want to know more about an upcoming trip, registration or the Zuri community? Reach out through our social channels and follow along for updates.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <a href="https://www.instagram.com/zuriitravels?cnvx=b3Q1cTU5ZGw0bjM3&utm_source=qr" target="_blank" rel="noreferrer" className="group rounded-3xl border border-slate-100 p-8 transition hover:-translate-y-1 hover:shadow-xl md:p-10">
            <Camera size={32} className="text-[#FF914D]" />
            <h2 className="mt-6 text-2xl font-extrabold text-[#123B63]">Instagram</h2>
            <p className="mt-3 leading-relaxed text-slate-500">Follow Zuri for community updates, trip announcements and moments from our adventures.</p>
            <span className="mt-7 inline-flex items-center gap-2 font-bold text-[#123B63]">Visit Instagram <ArrowUpRight size={18} /></span>
          </a>
          <a href="https://www.tiktok.com/@zuritravels?_r=1&_t=ZS-9BuukiILBlC" target="_blank" rel="noreferrer" className="group rounded-3xl border border-slate-100 p-8 transition hover:-translate-y-1 hover:shadow-xl md:p-10">
            <Music2 size={32} className="text-[#FF914D]" />
            <h2 className="mt-6 text-2xl font-extrabold text-[#123B63]">TikTok</h2>
            <p className="mt-3 leading-relaxed text-slate-500">Catch the energy, discover places and see what the Zuri community is getting up to.</p>
            <span className="mt-7 inline-flex items-center gap-2 font-bold text-[#123B63]">Visit TikTok <ArrowUpRight size={18} /></span>
          </a>
        </div>
        <div className="mx-auto mt-8 max-w-7xl rounded-3xl border border-[#DCEAF3] bg-white p-7 shadow-sm md:p-8">
          <p className="text-sm font-bold uppercase tracking-[2px] text-[#E97835]">Prefer email?</p>
          <a href="mailto:zuritravels26@gmail.com" className="mt-2 inline-flex items-center gap-2 text-lg font-extrabold text-[#123B63] transition-colors hover:text-[#E97835]">
            zuritravels26@gmail.com <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="mx-auto mt-10 max-w-7xl rounded-3xl bg-[#F5FAFD] p-8 text-center md:p-12">
          <Compass size={30} className="mx-auto text-[#FF914D]" />
          <h2 className="mt-4 text-2xl font-extrabold text-[#123B63]">Ready to explore with us?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-500">Browse the upcoming adventures and find the experience you want to be part of.</p>
          <Link to="/events" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF914D] px-7 py-3.5 font-bold text-white transition hover:bg-[#ed7c37]">Explore Adventures <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </div>
  )
}

export default Contact
