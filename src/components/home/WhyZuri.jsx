import {
  Users,
  Compass,
  Heart,
  Camera,
  ArrowUpRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const benefits = [
  {
    number: '01',
    icon: Users,
    title: 'Meet Your People',
    description:
      'Meet young people with similar interests, make new friends and build connections beyond your everyday circles.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Discover More',
    description:
      'Step outside your usual routine, explore new destinations and experience places you might never have visited.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Belong Somewhere',
    description:
      'Be part of a community where shared experiences create lasting friendships and meaningful connections.',
  },
  {
    number: '04',
    icon: Camera,
    title: 'Make Memories',
    description:
      'Collect stories, capture unforgettable moments and create experiences worth talking about long after the trip.',
  },
]

function WhyZuri() {
  return (
    <section className="bg-[#092A46] py-14 sm:py-16 lg:py-24 px-5 sm:px-6 md:px-8 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* INTRODUCTION */}
        <div className="grid lg:grid-cols-2 gap-9 lg:gap-20 items-center">

          <div>

            <span className="text-[#FF914D] uppercase tracking-[3px] text-sm font-bold">
              The Zuri Difference
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mt-4 sm:mt-6">

              Travel is better
              <br />

              <span className="text-[#A8DDF5]">
                Together.
              </span>

            </h2>

            <p className="text-blue-100/75 text-base sm:text-lg leading-relaxed mt-5 sm:mt-7 max-w-xl">

              The best part of travelling isn't always the destination.
              Sometimes, it's the people you meet, the conversations
              you have and the memories you create along the way.

            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 mt-9 bg-[#FF914D] hover:bg-[#ed7c37] text-[#092A46] px-7 py-4 rounded-full font-bold transition-all duration-300"
            >
              Get to Know Us
              <ArrowUpRight size={19} />
            </Link>

          </div>


          {/* VISUAL */}
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000&q=85"
              alt="Friends enjoying time together"
              loading="lazy"
              className="w-full h-56 sm:h-72 lg:h-[420px] object-cover rounded-2xl sm:rounded-3xl"
            />

            <div className="absolute -bottom-4 left-3 sm:-bottom-5 sm:-left-5 lg:-left-8 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl max-w-[220px] sm:max-w-[260px]">

              <p className="text-[#FF914D] text-xs font-bold uppercase tracking-widest">
                More Than Travel
              </p>

              <h3 className="text-[#123B63] text-xl md:text-2xl font-extrabold mt-2">
                It's about the journey we share.
              </h3>

            </div>

          </div>

        </div>


        {/* BENEFITS */}
        <div className="mt-16 sm:mt-20 lg:mt-24">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-7 sm:mb-10">

            <div>

              <span className="text-[#FF914D] text-xs uppercase tracking-widest font-bold">
                What Makes Us Different
              </span>

              <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-4">
                More reasons to explore.
              </h3>

            </div>

            <p className="text-blue-100/65 max-w-md leading-relaxed">
              Every Zuri experience is an opportunity to discover,
              connect and enjoy something beyond the ordinary.
            </p>

          </div>


          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-5 sm:gap-6 lg:gap-8">

            {benefits.map((benefit) => {

              const Icon = benefit.icon

              return (

                <div
                  key={benefit.number}
                  className="border-t border-white/20 pt-4 sm:pt-6 group min-w-0"
                >

                  <div className="flex justify-between items-center">

                    <span className="text-[#FF914D] font-bold text-sm">
                      {benefit.number}
                    </span>

                    <Icon
                      size={21}
                      className="text-[#A8DDF5] group-hover:text-[#FF914D] transition-colors"
                    />

                  </div>

                  <h4 className="text-white text-base sm:text-lg lg:text-xl font-bold mt-4 sm:mt-5">
                    {benefit.title}
                  </h4>

                  <p className="text-blue-100/65 text-xs sm:text-sm leading-relaxed mt-2 sm:mt-3">
                    {benefit.description}
                  </p>

                </div>

              )

            })}

          </div>

        </div>

      </div>

    </section>
  )
}

export default WhyZuri