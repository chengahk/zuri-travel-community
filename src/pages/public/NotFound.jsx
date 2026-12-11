import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F5FAFD] px-6 py-20 text-center">
      <div className="max-w-xl">
        <Compass size={42} className="mx-auto text-[#FF914D]" />
        <p className="mt-6 text-sm font-bold uppercase tracking-[3px] text-[#FF914D]">404 · Off the map</p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#123B63] md:text-6xl">This page isn't on our route.</h1>
        <p className="mt-5 leading-relaxed text-slate-500">The page may have moved, or the address may be incorrect. Let's get you back to exploring.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#123B63] px-7 py-3.5 font-bold text-white transition hover:bg-[#092A46]"><ArrowLeft size={18} /> Back to Home</Link>
      </div>
    </section>
  )
}

export default NotFound
