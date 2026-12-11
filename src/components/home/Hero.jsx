import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Compass } from 'lucide-react'
import heroImage from '../../assets/images/destinations/hero-travel.jpg'

function Hero() {
  return (
    <section className="relative isolate flex min-h-[690px] items-center overflow-hidden bg-[#092A46] sm:min-h-[720px] lg:min-h-[760px]">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="A beautiful landscape waiting to be explored"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#092A46]/75 via-[#092A46]/55 to-[#092A46]/90 md:bg-gradient-to-r md:from-[#092A46]/90 md:via-[#092A46]/65 md:to-[#092A46]/15" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white backdrop-blur-md sm:text-sm">
            <Compass size={16} className="shrink-0 text-[#FF914D]" />
            Zimbabwe's travel community
          </div>

          <div className="mb-4 flex flex-wrap items-end gap-x-4 gap-y-1">
            <span className="text-[clamp(3.8rem,13vw,7.5rem)] font-black leading-[0.82] tracking-[-0.075em] text-white">ZURI</span>
            <span className="mb-1 text-[0.68rem] font-extrabold uppercase leading-tight tracking-[0.28em] text-[#A8DDF5] sm:mb-2 sm:text-sm">
              TRAVEL<br />COMMUNITY
            </span>
          </div>

          <h1 className="max-w-3xl text-[clamp(2.35rem,8.4vw,5.6rem)] font-extrabold leading-[1.02] tracking-tight text-white">
            Your People. Your Places.
            <span className="block text-[#FF914D]">Your Adventures.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:mt-8 sm:text-xl sm:leading-relaxed">
            Meet your people, discover beautiful places and make memories through shared adventures with the Zuri community.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/events" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#FF914D] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#ed7c37] sm:min-w-56">
              Explore Adventures <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/65 bg-white/5 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#123B63] sm:min-w-52">
              Get to Know Zuri
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm font-medium text-white/80 sm:mt-10">
            <MapPin size={16} className="text-[#FF914D]" />
            <span>Made for explorers. Rooted in Zimbabwe.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
