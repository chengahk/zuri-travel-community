import Hero from '../../components/home/Hero'
import CommunityIntro from '../../components/home/CommunityIntro'
import UpcomingEvents from '../../components/home/UpcomingEvents'
import WhyZuri from '../../components/home/WhyZuri'
import FeaturedTrips from '../../components/home/FeaturedTrips'
import Testimonials from '../../components/home/Testimonials'
import MemoryPreview from '../../components/home/MemoryPreview'

function Home() {
  return (
    <>
      <Hero />
      <CommunityIntro />
      {/* Put Zuri's organised experiences before general destination discovery. */}
      <UpcomingEvents />
      <WhyZuri />
      <FeaturedTrips />
      <MemoryPreview />
      {/* Keep the community-story space, but do not invent testimonials. */}
      <Testimonials />
    </>
  )
}

export default Home
