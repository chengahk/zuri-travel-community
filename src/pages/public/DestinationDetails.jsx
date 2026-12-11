import { useParams, Link } from 'react-router-dom'

import {
  MapPin,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Mountain,
  Camera,
  Compass,
  CheckCircle2,
  Waves,
  Bike,
  Trees,
  Binoculars,
  Zap,
  Leaf,
  Bird,
  Footprints,
} from 'lucide-react'

// ==========================================
// DESTINATION DATA
// ==========================================

const destinations = {
  // ========================================
  // LAKE ALEXANDER
  // ========================================

  'lake-alexandra': {
    name: 'Lake Alexander',
    location: 'Penhalonga, Mutare, Zimbabwe',

    tagline: 'Discover tranquility and adventure in the Eastern Highlands.',

    description:
      'Escape the ordinary at Lake Alexander Country Resort, a waterfront destination nestled in the Eastern Highlands of Zimbabwe. Located in Penhalonga near Mutare, the resort offers beautiful natural surroundings, exciting outdoor activities and opportunities to unwind. Whether you want to explore the lake, enjoy the surrounding scenery or experience an adventure, Lake Alexander offers a memorable getaway.',

    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1800&q=90',

    highlights: [
      'Beautiful waterfront scenery in the Eastern Highlands.',
      'Boating and kayaking experiences.',
      'Outdoor adventures including ziplining and jet skiing.',
      'Nature experiences including bird and game viewing.',
      'Restaurant, bar and accommodation facilities.',
    ],

    activities: [
      {
        title: 'Boating & Kayaking',
        description:
          'Navigate the peaceful waters of Lake Alexander and enjoy the surrounding lakeside scenery.',
        image:
          'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=85',
        icon: Waves,
      },
      {
        title: 'Jet Ski',
        description:
          'Experience the excitement of water sports on Lake Alexander with the resort’s jet skis.',
        image:
          'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=85',
        icon: Zap,
      },
      {
        title: 'Ziplining',
        description:
          'Enjoy an aerial adventure through the fresh mountain air.',
        image:
          'https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=85',
        icon: Mountain,
      },
      {
        title: 'Hiking Trails',
        description:
          'Explore scenic trails through the mountainous terrain surrounding the resort.',
        image:
          'https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=85',
        icon: Footprints,
      },
      {
        title: 'Bike Trails',
        description:
          'Enjoy outdoor cycling along picturesque routes in the natural surroundings.',
        image:
          'https://images.unsplash.com/photo-1544191696-15693072a2f3?w=900&q=85',
        icon: Bike,
      },
      {
        title: 'Bird Viewing',
        description:
          'Discover the variety of birdlife found in the peaceful natural environment.',
        image:
          'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
        icon: Binoculars,
      },
      {
        title: 'Game Viewing',
        description:
          'Enjoy opportunities to observe wildlife in its natural habitat.',
        image:
          'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
        icon: Trees,
      },
      {
        title: 'Swimming',
        description:
          'Relax and refresh in the resort swimming facilities. Confirm guest access requirements with the resort.',
        image:
          'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=900&q=85',
        icon: Waves,
      },
    ],

    gallery: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=85',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
    ],

    eventId: 'lake-alexandra',
    eventName: 'Lake Alexandra Day Trip',
  },

  // ========================================
  // BVUMBA
  // ========================================

  bvumba: {
    name: 'Bvumba',
    location: 'Manicaland, Zimbabwe',

    tagline: 'Escape to the Mountains of Mist.',

    description:
      'Discover Bvumba, one of Zimbabwe’s beautiful highland destinations. Located in the Eastern Highlands near Mutare, Bvumba is celebrated for its mist-covered mountains, indigenous forests, botanical gardens and breathtaking valley views. Whether you want to explore nature trails, discover beautiful gardens, enjoy birdwatching or simply escape the busy city, Bvumba offers a refreshing experience surrounded by nature.',

    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bvumba%20mountains.JPG',

    highlights: [
      'Explore the beautiful Vumba Botanical Gardens.',
      'Discover indigenous forests and natural walking trails.',
      'Experience waterfalls and scenic natural surroundings.',
      'Enjoy birdwatching and discover the region’s biodiversity.',
      'Take in breathtaking mountain and valley views.',
      'Experience the peaceful atmosphere of the Eastern Highlands.',
    ],

    activities: [
      {
        title: 'Vumba Botanical Gardens',
        description:
          'Explore landscaped gardens, beautiful flowers, perennial streams and peaceful walking paths. Discover the botanical reserve and its indigenous plant life.',
        image:
          'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85',
        icon: Leaf,
      },
      {
        title: 'Bunga Forest Exploration',
        description:
          'Discover indigenous woodland, natural streams and forest trails while enjoying the unique natural environment of the Eastern Highlands.',
        image:
          'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=85',
        icon: Trees,
      },
      {
        title: 'Waterfall Exploration',
        description:
          'Experience the beauty of waterfalls and the peaceful natural surroundings of the Bvumba region.',
        image:
          'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
        icon: Waves,
      },
      {
        title: 'Birdwatching',
        description:
          'Discover the rich birdlife of the Bvumba mountains, an area known for its diverse natural habitats and interesting bird species.',
        image:
          'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900&q=85',
        icon: Bird,
      },
      {
        title: 'Mountain Walks & Hiking',
        description:
          'Explore the highland scenery through walking trails and hiking opportunities, with beautiful views across the surrounding valleys.',
        image:
          'https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=85',
        icon: Footprints,
      },
      {
        title: 'Scenic Sightseeing',
        description:
          'Enjoy the misty mountain atmosphere, forested hills and panoramic views that make Bvumba a memorable Eastern Highlands destination.',
        image:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85',
        icon: Mountain,
      },
    ],

    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bvumba%20mountains.JPG',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
    ],

    eventId: 'bvumba-getaway',
    eventName: 'Bvumba Getaway',
  },

  // ========================================
  // MAZOWE
  // ========================================

  mazowe: {
    name: 'Mazowe',
    location: 'Mashonaland Central, Zimbabwe',

    tagline: 'Relax, explore and make memories.',

    description:
      'Mazowe offers an opportunity to step away from the busy routine and enjoy a refreshing getaway. Known for its countryside atmosphere and natural surroundings, the area provides an opportunity to relax, explore and spend quality time with friends. Join the Zuri Travel Community and experience a different side of Zimbabwe.',

    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800&q=90',

    highlights: [
      'Enjoy a relaxing countryside getaway.',
      'Explore natural surroundings and scenic landscapes.',
      'Experience a change of scenery away from the city.',
      'Connect with fellow travelers.',
      'Create memorable experiences with the Zuri community.',
    ],

    activities: [
      {
        title: 'Outdoor Exploration',
        description:
          'Enjoy the natural surroundings and discover the scenery of the Mazowe countryside.',
        image:
          'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85',
        icon: Mountain,
      },
      {
        title: 'Nature & Relaxation',
        description:
          'Take time away from everyday routines and enjoy a peaceful outdoor experience.',
        image:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85',
        icon: Leaf,
      },
      {
        title: 'Photography',
        description:
          'Capture beautiful landscapes, memorable moments and the scenery around you.',
        image:
          'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85',
        icon: Camera,
      },
      {
        title: 'Community Experiences',
        description:
          'Share experiences, meet new people and create memories with other travelers.',
        image:
          'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85',
        icon: Compass,
      },
    ],

    gallery: [
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85',
    ],

    eventId: 'mazowe-getaway',
    eventName: 'Mazowe Getaway',
  },

  // ========================================
  // NYANGA
  // ========================================

  nyanga: {
    name: 'Nyanga',
    location: 'Manicaland, Zimbabwe',

    tagline: 'Find your adventure in the mountains.',

    description:
      'Discover the beauty of Nyanga, a destination celebrated for its mountain landscapes, fresh air, waterfalls and outdoor experiences. From scenic views to opportunities for exploration, Nyanga offers a memorable escape for anyone looking to experience more of Zimbabwe. Explore the Eastern Highlands and enjoy a getaway surrounded by nature.',

    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG',

    highlights: [
      'Explore beautiful mountain landscapes.',
      'Discover scenic waterfalls.',
      'Enjoy outdoor adventures and nature walks.',
      'Experience the beauty of the Eastern Highlands.',
      'Capture unforgettable mountain scenery.',
    ],

    activities: [
      {
        title: 'Mountain Adventures',
        description:
          'Explore the beautiful mountain scenery of Nyanga and enjoy the fresh air of the Eastern Highlands.',
        image:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85',
        icon: Mountain,
      },
      {
        title: 'Waterfall Exploration',
        description:
          'Discover the natural beauty of waterfalls and surrounding landscapes.',
        image:
          'https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG',
        icon: Waves,
      },
      {
        title: 'Nature Walks',
        description:
          'Enjoy outdoor walks through the beautiful natural environment and scenic mountain surroundings.',
        image:
          'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=85',
        icon: Trees,
      },
      {
        title: 'Scenic Photography',
        description:
          'Capture the incredible scenery, mountain views and memorable moments.',
        image:
          'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
        icon: Camera,
      },
    ],

    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nyangombefalls.JPG',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
    ],

    eventId: 'nyanga-escape',
    eventName: 'Nyanga Escape',
  },
}

// ==========================================
// DESTINATION DETAILS COMPONENT
// ==========================================

function DestinationDetails() {
  const { slug } = useParams()

  const destination = destinations[slug]

  // DESTINATION NOT FOUND
  if (!destination) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-extrabold text-[#123B63] mb-4">
          Destination Not Found
        </h1>

        <p className="text-slate-500 mb-7">
          We couldn't find the destination you are looking for.
        </p>

        <Link
          to="/destinations"
          className="bg-[#123B63] text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-500 transition"
        >
          Back to Destinations
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">

      {/* HERO SECTION */}
      <section className="relative min-h-[500px] md:min-h-[620px] flex items-center">

        <img
          src={destination.image}
          alt={destination.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071C31]/90 via-[#071C31]/55 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 text-white">

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-orange-400 mb-12 transition"
          >
            <ArrowLeft size={17} />
            All Destinations
          </Link>

          <div className="max-w-3xl">

            <div className="flex items-center gap-2 text-orange-400 font-bold tracking-widest uppercase text-sm mb-5">
              <MapPin size={17} />
              {destination.location}
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
              {destination.name}
            </h1>

            <p className="text-xl md:text-2xl text-slate-200 mb-9">
              {destination.tagline}
            </p>

            <Link
              to={`/events/${destination.eventId}`}
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition"
            >
              Explore This Trip
              <ArrowRight size={19} />
            </Link>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>

            <p className="text-orange-500 font-bold tracking-widest text-sm mb-4">
              GET TO KNOW THE DESTINATION
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#123B63] mb-7">
              Experience More with Zuri
            </h2>

            <p className="text-slate-600 leading-8 text-lg">
              {destination.description}
            </p>

          </div>

          <div className="bg-[#F3F7FA] rounded-3xl p-8 md:p-10">

            <h3 className="text-2xl font-bold text-[#123B63] mb-7">
              Destination Highlights
            </h3>

            <div className="space-y-5">

              {destination.highlights.map((highlight, index) => (
                <div key={index} className="flex gap-3 items-start">

                  <CheckCircle2
                    className="text-orange-500 shrink-0 mt-1"
                    size={21}
                  />

                  <p className="text-slate-600">
                    {highlight}
                  </p>

                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* LAKE ALEXANDER VISITOR INFORMATION */}
      {slug === 'lake-alexandra' && (
        <section className="bg-white py-20 px-6">

          <div className="max-w-7xl mx-auto">

            <div className="text-center mb-12">

              <p className="text-orange-500 font-bold tracking-widest text-sm mb-4">
                PLAN YOUR VISIT
              </p>

              <h2 className="text-3xl md:text-4xl font-extrabold text-[#123B63] mb-4">
                Visitor Information
              </h2>

              <p className="text-slate-500 max-w-2xl mx-auto">
                Everything you need to know before exploring Lake Alexander
                Country Resort.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-8">

              {/* LOCATION */}
              <div className="bg-[#F5F8FB] rounded-2xl p-8">

                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-5">
                  <MapPin className="text-orange-500" size={24} />
                </div>

                <h3 className="text-xl font-bold text-[#123B63] mb-3">
                  Location
                </h3>

                <p className="text-slate-600 leading-7 mb-5">
                  Lot 2 Drennan, Penhalonga, near Mutare,
                  Manicaland, Zimbabwe.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Lake+Alexander+Country+Resort+Penhalonga+Zimbabwe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-[#123B63] transition"
                >
                  View location on Google Maps
                  <ArrowRight size={17} />
                </a>

              </div>

              {/* FACILITIES */}
              <div className="bg-[#F5F8FB] rounded-2xl p-8">

                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-5">
                  <Mountain className="text-orange-500" size={24} />
                </div>

                <h3 className="text-xl font-bold text-[#123B63] mb-3">
                  Resort Facilities
                </h3>

                <ul className="space-y-3 text-slate-600">
                  <li>• Accommodation facilities</li>
                  <li>• Restaurant and bar</li>
                  <li>• Waterfront recreational experiences</li>
                  <li>• Outdoor adventure activities</li>
                </ul>

              </div>

            </div>

            {/* OFFICIAL RESORT WEBSITE */}
            <div className="mt-8 bg-[#123B63] rounded-3xl p-8 md:p-12 text-center text-white">

              <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
                Want to Know More?
              </h3>

              <p className="text-slate-200 max-w-2xl mx-auto mb-8 leading-7">
                Visit the official Lake Alexander Country Resort website
                for additional information about accommodation, facilities,
                activities and bookings.
              </p>

              <a
                href="https://lakealexander.co.zw/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition"
              >
                Visit Official Resort Website
                <ArrowRight size={19} />
              </a>

              <p className="text-xs text-slate-300 mt-6">
                Activity availability, access requirements and prices
                should be confirmed directly with the resort.
              </p>

            </div>

          </div>
        </section>
      )}

      {/* GALLERY */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

          <div>

            <p className="text-orange-500 font-bold tracking-widest text-sm mb-4">
              A GLIMPSE OF THE EXPERIENCE
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#123B63]">
              Explore {destination.name}
            </h2>

          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <Camera size={19} className="text-orange-500" />
            <span className="text-sm">Discover somewhere new</span>
          </div>

        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">

          {destination.gallery.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl h-64"
            >

              <img
                src={image}
                alt={`${destination.name} scenery ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />

            </div>
          ))}

        </div>
      </section>

      {/* UPCOMING TRIP CTA */}
      <section className="bg-[#123B63] py-20 px-6">

        <div className="max-w-4xl mx-auto text-center text-white">

          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Mountain size={28} className="text-orange-400" />
          </div>

          <p className="text-orange-400 font-bold tracking-widest text-sm mb-4">
            YOUR NEXT ADVENTURE AWAITS
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Ready to Experience {destination.name}?
          </h2>

          <p className="text-slate-200 text-lg leading-8 max-w-2xl mx-auto mb-9">
            Join the Zuri Travel Community and turn your next getaway
            into an unforgettable experience.
          </p>

          <Link
            to={`/events/${destination.eventId}`}
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition"
          >
            <CalendarDays size={19} />
            View {destination.eventName}
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </div>
  )
}

export default DestinationDetails
