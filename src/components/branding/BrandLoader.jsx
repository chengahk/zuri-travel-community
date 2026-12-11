import BrandLogo from './BrandLogo'

function BrandLoader() {
  return (
    <div className="zuri-loader" role="status" aria-label="Loading Zuri Travel Community">
      <div className="zuri-loader__content">
        <BrandLogo imageClassName="zuri-loader__logo" />
        <span className="zuri-loader__line" />
        <p>Adventure is calling.</p>
      </div>
    </div>
  )
}

export default BrandLoader
