import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'
import BrandLogo from '../branding/BrandLogo'

function Footer() {
  return (
    <footer className="zuri-footer">
      <div className="zuri-footer__top">

        <div className="zuri-footer__brand">
          <Link to="/" aria-label="Zuri Travel Community home">
            <BrandLogo variant="light" showTagline />
          </Link>

          <p>
            Discover new places, meet your people and create memories
            that stay with you long after the journey ends.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <div className="zuri-footer__links">
            <Link to="/">Home</Link>
            <Link to="/about">Our Story</Link>
            <Link to="/events">Upcoming Adventures</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/gallery">Our Memories</Link>
          </div>
        </div>

        <div>
          <h3>Be part of it</h3>
          <div className="zuri-footer__links">
            <Link to="/events">Join an Adventure</Link>
            <Link to="/destinations">Suggest a Destination</Link>
            <Link to="/reviews">Community Reviews</Link>
            <Link to="/contact">Contact Zuri</Link>
          </div>
        </div>

        <div>
          <h3>Follow the journey</h3>

          <p className="zuri-footer__muted">
            Find us on social media for trip announcements,
            updates and community moments.
          </p>

          <div className="zuri-footer__socials">
            <a
              href="https://www.instagram.com/zuriitravels?cnvx=b3Q1cTU5ZGw0bjM3&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://www.tiktok.com/@zuritravels?_r=1&_t=ZS-9BuukiILBlC"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
                <path d="M19.6 7.1a5.2 5.2 0 0 1-3.2-4.6h-3.5v13.1a2.8 2.8 0 1 1-2.8-2.8c.4 0 .8.1 1.1.2V9.5a6.4 6.4 0 1 0 5.2 6.3V9.2a8.6 8.6 0 0 0 4.7 1.4V7.1h-1.5Z"/>
              </svg>
            </a>
          </div>

          <a className="zuri-footer__email" href="mailto:zuritravels26@gmail.com">
            zuritravels26@gmail.com
          </a>

          <p className="zuri-footer__location">
            <MapPin size={16} /> Zimbabwe
          </p>
        </div>

      </div>

      <div className="zuri-footer__bottom">
        <span>
          © {new Date().getFullYear()} Zuri Travel Community.
          All rights reserved.
        </span>

        <span>
          Developed by <strong>DANCHE Technologies</strong>
        </span>

        <Link
          to="/events"
          className="zuri-footer__back-to-top"
        >
          Find your next adventure <ArrowUpRight size={15} />
        </Link>
      </div>
    </footer>
  )
}

export default Footer
