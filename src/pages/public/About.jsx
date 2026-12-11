import {
  Users,
  Compass,
  Heart,
  Globe,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function About() {
  const values = [
    {
      icon: Users,
      title: 'Community',
      description:
        'We believe meaningful connections make every adventure better. Zuri brings people together through shared experiences.',
    },
    {
      icon: Compass,
      title: 'Discovery',
      description:
        'There is always somewhere new to explore, something new to experience and another story waiting to happen.',
    },
    {
      icon: Heart,
      title: 'Belonging',
      description:
        'Everyone deserves to feel welcome, included and part of something bigger than themselves.',
    },
    {
      icon: Globe,
      title: 'Adventure',
      description:
        'We encourage people to step outside their comfort zones, explore and embrace new experiences.',
    },
  ]

  return (
    <div className="bg-white">

      {/* PAGE HERO */}
      <section className="bg-[#092A46] px-6 md:px-8 py-24 md:py-32">

        <div className="max-w-7xl mx-auto">

          <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
            Get to Know Us
          </span>

          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-6 max-w-4xl">
            We're building a community
            <span className="text-[#A8DDF5]"> beyond destinations.</span>
          </h1>

          <p className="text-blue-100/75 text-lg md:text-xl leading-relaxed mt-8 max-w-2xl">
            Zuri is about bringing people together, discovering new
            places and creating experiences that become stories worth
            sharing.
          </p>

        </div>

      </section>


      {/* OUR STORY */}
      <section className="py-20 md:py-28 px-6 md:px-8">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div>

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              Our Story
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold leading-tight mt-5">
              More than just going places.
            </h2>

            <div className="space-y-5 text-slate-600 leading-relaxed mt-8">

              <p>
                Zuri Travel Community began on 13 April 2026 with
                an idea: travel should be about more than reaching
                a destination.
              </p>

              <p>
                It should be about the people you meet, the friendships
                you build, the experiences you share and the memories
                you carry long after the journey ends.
              </p>

              <p>
                We are creating a space where young people can connect,
                explore different destinations and experience more
                of what life has to offer together.
              </p>

            </div>

          </div>

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000&q=85"
              alt="Friends enjoying an experience together"
              loading="lazy"
              className="w-full h-[350px] md:h-[500px] object-cover rounded-3xl"
            />

            <div className="absolute -bottom-6 -left-3 md:-left-8 bg-[#FF914D] p-6 md:p-8 rounded-2xl shadow-xl">

              <p className="text-[#092A46] text-3xl md:text-4xl font-extrabold">
                13.04.26
              </p>

              <p className="text-[#092A46] text-sm font-semibold mt-1">
                The beginning of Zuri
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* PURPOSE */}
      <section className="bg-[#EAF7FD] py-20 md:py-24 px-6 md:px-8">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

          <div className="bg-white rounded-3xl p-8 md:p-12">

            <span className="text-[#FF914D] uppercase tracking-widest text-sm font-bold">
              Our Purpose
            </span>

            <h2 className="text-[#123B63] text-3xl font-extrabold mt-5">
              Our Mission
            </h2>

            <p className="text-slate-600 leading-relaxed mt-5">
              To bring young people together through travel,
              shared experiences and meaningful connections,
              creating opportunities to explore, belong and grow.
            </p>

          </div>

          <div className="bg-[#092A46] rounded-3xl p-8 md:p-12">

            <span className="text-[#FF914D] uppercase tracking-widest text-sm font-bold">
              Our Ambition
            </span>

            <h2 className="text-white text-3xl font-extrabold mt-5">
              Our Vision
            </h2>

            <p className="text-blue-100/75 leading-relaxed mt-5">
              To build a vibrant travel community where young people
              can discover destinations, form lasting friendships
              and create unforgettable experiences together.
            </p>

          </div>

        </div>

      </section>


      {/* OUR VALUES */}
      <section className="py-20 md:py-28 px-6 md:px-8">

        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mb-14">

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              What We Believe
            </span>

            <h2 className="text-[#123B63] text-3xl md:text-5xl font-extrabold mt-5">
              The values behind every adventure.
            </h2>

            <p className="text-slate-500 leading-relaxed mt-5">
              These principles shape how we connect, travel and
              build the Zuri community.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="border-t border-blue-100 pt-7"
                >

                  <div className="w-14 h-14 bg-[#EAF7FD] rounded-2xl flex items-center justify-center">

                    <Icon size={26} className="text-[#123B63]" />

                  </div>

                  <h3 className="text-[#123B63] text-xl font-bold mt-6">
                    {value.title}
                  </h3>

                  <p className="text-slate-500 text-sm leading-7 mt-3">
                    {value.description}
                  </p>

                </div>
              )
            })}

          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}
      <section className="bg-[#092A46] py-20 px-6 md:px-8">

        <div className="max-w-4xl mx-auto text-center">

          <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
            Your Journey Starts Here
          </span>

          <h2 className="text-white text-3xl md:text-5xl font-extrabold mt-5">
            There's a place for you in the Zuri community.
          </h2>

          <p className="text-blue-100/70 mt-6 leading-relaxed">
            Meet new people, discover new places and become part
            of experiences worth remembering.
          </p>

          <Link
            to="/events"
            className="inline-flex items-center gap-3 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-8 py-4 rounded-full font-bold mt-9 transition"
          >
            Explore Adventures
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </section>

    </div>
  )
}

export default About