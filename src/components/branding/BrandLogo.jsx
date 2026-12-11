import logo from '../../assets/images/branding/logo.webp'

/** Reusable Zuri logo. Use `variant="light"` on dark backgrounds. */
function BrandLogo({ variant = 'default', className = '', imageClassName = '', showTagline = false }) {
  return (
    <span className={`zuri-brand-lockup zuri-brand-lockup--${variant} ${className}`.trim()}>
      <img
        src={logo}
        alt="Zuri Travel Community"
        className={`zuri-brand-logo ${imageClassName}`.trim()}
      />
      {showTagline && (
        <span className="zuri-brand-tagline">More than travel. It’s a community.</span>
      )}
    </span>
  )
}

export default BrandLogo
