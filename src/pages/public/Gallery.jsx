import { useEffect, useState } from 'react'
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react'

const galleryImages = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  src: `${import.meta.env.BASE_URL}images/gallery/gallery-${String(index + 1).padStart(2, '0')}.webp`,
  alt: `Zuri Travel Community trip photograph ${index + 1}`,
}))

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null
  const activeImage = isOpen ? galleryImages[activeIndex] : null

  const closeViewer = () => setActiveIndex(null)
  const showPrevious = () => setActiveIndex((current) => (
    current === null ? null : (current - 1 + galleryImages.length) % galleryImages.length
  ))
  const showNext = () => setActiveIndex((current) => (
    current === null ? null : (current + 1) % galleryImages.length
  ))

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="zuri-gallery-page">
      <section className="zuri-gallery-hero">
        <div className="zuri-gallery-hero__content">
          <span className="zuri-gallery-hero__icon"><Camera size={25} /></span>
          <p className="zuri-gallery-eyebrow">Our memories</p>
          <h1>Moments worth <span>remembering.</span></h1>
          <p className="zuri-gallery-hero__lead">
            Every journey tells a story. Explore the places we've visited,
            the experiences we've shared and the memories we've created together.
          </p>
        </div>
        <div className="zuri-gallery-hero__decoration" aria-hidden="true" />
      </section>

      <section className="zuri-gallery-content" aria-labelledby="zuri-gallery-title">
        <div className="zuri-gallery-heading">
          <div>
            <p className="zuri-gallery-eyebrow">Through our lens</p>
            <h2 id="zuri-gallery-title">The Zuri collection</h2>
            <p className="zuri-gallery-description">
              Little moments, unforgettable places and people who make every trip special.
            </p>
          </div>
          <span className="zuri-gallery-count">{galleryImages.length} moments</span>
        </div>

        <div className="zuri-gallery-grid">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`zuri-gallery-tile zuri-gallery-tile--${(index % 6) + 1}`}
              aria-label={`Open photograph ${index + 1}`}
            >
              <img src={image.src} alt={image.alt} loading={index < 3 ? 'eager' : 'lazy'} />
              <span className="zuri-gallery-tile__overlay">
                <span className="zuri-gallery-tile__label">
                  <Camera size={16} /> View memory
                </span>
                <span className="zuri-gallery-tile__number">{String(index + 1).padStart(2, '0')}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {isOpen && activeImage && (
        <div
          className="zuri-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={closeViewer}
        >
          <button className="zuri-lightbox__close" type="button" onClick={closeViewer} aria-label="Close photo viewer">
            <X size={26} />
          </button>
          <button
            className="zuri-lightbox__nav zuri-lightbox__nav--previous"
            type="button"
            onClick={(event) => { event.stopPropagation(); showPrevious() }}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={30} />
          </button>
          <figure className="zuri-lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>
              <span>Zuri memories</span>
              <span>{String(activeIndex + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}</span>
            </figcaption>
          </figure>
          <button
            className="zuri-lightbox__nav zuri-lightbox__nav--next"
            type="button"
            onClick={(event) => { event.stopPropagation(); showNext() }}
            aria-label="Next photograph"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </div>
  )
}

export default Gallery
