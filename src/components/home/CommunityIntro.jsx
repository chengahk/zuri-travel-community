import { Users, Compass, Heart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const experiences = [
  {
    icon: Users,
    title: 'Meet Your People',
    description: 'Connect with young people who share your curiosity and love for adventure.',
  },
  {
    icon: Compass,
    title: 'Discover New Places',
    description: 'Explore beautiful destinations, discover hidden gems and experience somewhere new.',
  },
  {
    icon: Heart,
    title: 'Create Memories',
    description: 'Enjoy meaningful experiences, shared laughter and friendships that go beyond the journey.',
  },
]

const communityImages = Array.from({ length: 7 }, (_, index) => ({
  id: index + 1,
  src: `${import.meta.env.BASE_URL}images/community/community-${String(index + 1).padStart(2, '0')}.webp`,
}))

function CommunityIntro() {
  return (
    <section className="zuri-community-intro">
      <div className="zuri-community-intro__inner">
        <div className="zuri-community-intro__story">
          <span className="zuri-eyebrow">Welcome to Zuri</span>

          <h2>
            More than travel.
            <span> It's about the people you meet and the memories you make.</span>
          </h2>

          <p className="zuri-community-intro__lead">
            Zuri Travel Community brings young people together through shared adventures.
            Discover new places, meet people who share your curiosity and create memories
            that last beyond the journey.
          </p>

          <Link to="/about" className="zuri-community-intro__link">
            Discover the Zuri story <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          className="zuri-community-collage"
          aria-label="Moments from the Zuri community"
        >
          {communityImages.map((image, index) => (
            <div
              className={`zuri-community-collage__tile zuri-community-collage__tile--${index + 1}`}
              key={image.id}
            >
              <img
                src={image.src}
                alt={`Zuri community moment ${image.id}`}
                loading={index < 3 ? 'eager' : 'lazy'}
                onError={(event) => {
                  console.error('Community image failed to load:', image.src)
                  event.currentTarget.style.visibility = 'hidden'
                }}
              />
            </div>
          ))}

          <div className="zuri-community-collage__note">
            <Sparkles size={18} aria-hidden="true" />
            <strong>More Than Travel</strong>
            <span>It's the people and experiences that matter.</span>
          </div>
        </div>
      </div>

      <div className="zuri-community-benefits">
        {experiences.map(({ icon: Icon, title, description }) => (
          <article className="zuri-community-benefit" key={title}>
            <div className="zuri-community-benefit__icon">
              <Icon size={23} strokeWidth={2} aria-hidden="true" />
            </div>

            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CommunityIntro
