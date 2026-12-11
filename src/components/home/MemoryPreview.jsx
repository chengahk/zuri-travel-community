import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera } from 'lucide-react'

const BASE_URL = import.meta.env.BASE_URL

const photos = [
  `${BASE_URL}images/gallery/gallery-02.webp`,
  `${BASE_URL}images/gallery/gallery-05.webp`,
  `${BASE_URL}images/gallery/gallery-08.webp`,
]

function MemoryPreview() {
  return (
    <section className="zuri-memory-section" aria-labelledby="zuri-memory-title">
      <div className="zuri-memory-section__inner">
        <div className="zuri-memory-heading">
          <div className="zuri-memory-heading__copy">
            <p className="zuri-gallery-eyebrow">The Zuri feeling</p>
            <h2 id="zuri-memory-title">Memories bring us together.</h2>
            <p>A glimpse of the moments, places and people that make travelling together special.</p>
          </div>
          <Link to="/gallery" className="zuri-memory-link">
            Explore our memories <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="zuri-memory-rail" aria-label="Recent Zuri travel memories">
          {photos.map((src, index) => (
            <Link to="/gallery" key={src} className={`zuri-memory-card zuri-memory-card--${index + 1}`}>
              <img
                src={src}
                alt={`Zuri community memory ${index + 1}`}
                loading="lazy"
              />
              <span className="zuri-memory-card__shade" />
              <span className="zuri-memory-card__caption">
                <Camera size={17} /> <span>View memory</span>
              </span>
              <span className="zuri-memory-card__index">0{index + 1}</span>
            </Link>
          ))}
        </div>

        <Link to="/gallery" className="zuri-memory-mobile-link">
          Explore the full gallery <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export default MemoryPreview
