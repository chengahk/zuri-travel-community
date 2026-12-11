import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const destinations = [
  {
    name: 'Victoria Falls',
    location: 'Matabeleland North, Zimbabwe',
    description:
      'Experience the beauty and power of one of Africa’s most iconic natural attractions.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/ZW%20VicFalls%20Main%20Fall.JPG',
    tag: 'Adventure',
    credit: 'Photo: Digr · CC BY-SA 3.0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:ZW_VicFalls_Main_Fall.JPG',
  },
  {
    name: 'Nyanga',
    location: 'Manicaland, Zimbabwe',
    description:
      'Discover breathtaking mountain scenery, fresh air and beautiful landscapes.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG',
    tag: 'Nature Escape',
    credit: 'Photo: Babakathy · CC0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:Nyangombefalls.JPG',
  },
  {
    name: 'Lake Kariba',
    location: 'Mashonaland West, Zimbabwe',
    description:
      'Enjoy beautiful waterside scenery and the peaceful atmosphere of the lake.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Lake%20Kariba%2C%20you%20Gem.jpg',
    tag: 'Getaway',
    credit: 'Photo: Tmasvaure · CC BY-SA 4.0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:Lake_Kariba,_you_Gem.jpg',
  },
]

function FeaturedTrips() {
  return (
    <section className="bg-[#F5FAFD] py-14 sm:py-18 lg:py-24 px-5 sm:px-6">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">

          <div>

            <span className="text-[#FF914D] font-bold uppercase tracking-[3px] text-sm">
              Find Your Next Escape
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#123B63] mt-4">
              Places Worth
              <span className="text-[#FF914D]"> Exploring.</span>
            </h2>

            <p className="text-slate-500 mt-5 max-w-xl leading-relaxed">
              From beautiful landscapes to unforgettable adventures,
              discover some of the places waiting to be explored.
            </p>

          </div>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-[#123B63] font-bold hover:text-[#FF914D] transition"
          >
            Explore Destinations
            <ArrowUpRight size={20} />
          </Link>

        </div>

        {/* DESTINATION CARDS */}
        <div className="zuri-carousel zuri-carousel--destinations">

          {destinations.map((destination) => (

            <article
              key={destination.name}
              className="zuri-carousel__item group flex h-full flex-col bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >

              {/* IMAGE */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#D9F0FB]">

                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm text-[#123B63] px-4 py-2 rounded-full text-xs font-bold">
                  {destination.tag}
                </div>

              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">

                <div className="flex items-center gap-2 text-[#FF914D] text-sm font-semibold">
                  <MapPin size={16} />
                  {destination.location}
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#123B63] mt-3">
                  {destination.name}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mt-3 flex-1">
                  {destination.description}
                </p>

                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 mt-6 text-[#123B63] font-bold text-sm group-hover:text-[#FF914D] transition"
                >
                  Discover Destination
                  <ArrowUpRight size={17} />
                </Link>

                {/* PHOTO CREDIT */}
                <div className="border-t border-slate-100 mt-5 pt-3">
                  <a
                    href={destination.creditUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-slate-400 hover:text-[#FF914D] transition"
                  >
                    {destination.credit}
                  </a>
                </div>

              </div>

            </article>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 text-center">

          <p className="text-slate-500">
            Have somewhere special in mind?
          </p>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 mt-4 bg-[#123B63] hover:bg-[#092A46] text-white px-8 py-4 rounded-full font-bold transition"
          >
            Suggest a Destination
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  )
}

export default FeaturedTrips