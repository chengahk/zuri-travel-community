import { MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const destinations = [
  {
    name: 'Lake Alexander',
    slug: 'lake-alexandra',
    location: 'Penhalonga, Mutare',
    description:
      'Discover a beautiful lakeside retreat in the Eastern Highlands, with exciting water activities, outdoor adventures and opportunities to unwind.',
    image:
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1800&q=90',
  },
  {
    name: 'Bvumba',
    slug: 'bvumba',
    location: 'Manicaland, Zimbabwe',
    description:
      'Discover the beauty of the Eastern Highlands through a relaxing weekend escape surrounded by mountains, forests and nature.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bvumba%20mountains.JPG',
  },
  {
    name: 'Mazowe',
    slug: 'mazowe',
    location: 'Mashonaland Central, Zimbabwe',
    description:
      'Enjoy a getaway filled with nature, relaxation, scenic surroundings and great company.',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85',
  },
  {
    name: 'Nyanga',
    slug: 'nyanga',
    location: 'Manicaland, Zimbabwe',
    description:
      'Explore mountain landscapes, waterfalls, fresh air and unforgettable outdoor adventures.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG',
  },
]

function Destinations() {
  return (
    <div className="bg-white min-h-screen">

      {/* PAGE HERO */}
      <section className="bg-[#123B63] text-white py-14 sm:py-20 lg:py-24 px-5 sm:px-6 text-center">
        <p className="text-orange-400 font-bold tracking-widest mb-4">
          EXPLORE ZIMBABWE
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 sm:mb-5 leading-tight">
          Discover Your Next Destination
        </h1>

        <p className="max-w-2xl mx-auto text-slate-200 text-lg">
          From peaceful escapes to exciting adventures, discover
          places worth experiencing with the Zuri community.
        </p>
      </section>

      {/* DESTINATION CARDS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-14 lg:py-16">

        <div className="zuri-carousel zuri-carousel--destinations">

          {destinations.map((destination) => (
            <Link
              key={destination.slug}
              to={`/destinations/${destination.slug}`}
              className="zuri-carousel__item group flex h-full flex-col rounded-2xl overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-xl transition duration-300"
            >

              {/* DESTINATION IMAGE */}
              <div className="aspect-[16/10] overflow-hidden bg-[#EAF7FD]">
                <img
                  src={destination.image}
                  alt={`${destination.name} destination`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />
              </div>

              {/* DESTINATION INFORMATION */}
              <div className="flex flex-1 flex-col p-5">

                <div className="flex items-center gap-2 text-sm text-orange-500 mb-3">
                  <MapPin size={16} />
                  {destination.location}
                </div>

                <h2 className="text-xl font-bold text-[#123B63] mb-3 group-hover:text-orange-500 transition">
                  {destination.name}
                </h2>

                <p className="text-slate-500 text-sm leading-6 mb-5 flex-1">
                  {destination.description}
                </p>

                <span className="inline-flex items-center gap-2 font-semibold text-[#123B63] group-hover:text-orange-500 transition">
                  Explore destination

                  <ArrowRight
                    size={17}
                    className="group-hover:translate-x-1 transition"
                  />
                </span>

              </div>
            </Link>
          ))}

        </div>
      </section>
    </div>
  )
}

export default Destinations