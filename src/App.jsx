import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import BrandLoader from './components/branding/BrandLoader'

function App() {
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsInitialLoading(false), 850)
    return () => window.clearTimeout(timer)
  }, [])

  // Reveal public sections and cards as they enter the viewport.
  // MutationObserver keeps the effect working when React Router changes pages.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    document.body.classList.add('zuri-motion-ready')
    const observed = new WeakSet()

    const revealTargets = (root = document) => {
      const selector = [
        'main > * > section',
        'main > section',
        'main .zuri-gallery-hero',
        'main .zuri-gallery-content',
        '.zuri-carousel__item',
        '.zuri-memory-card',
        '.zuri-gallery-tile',
      ].join(',')

      root.querySelectorAll?.(selector).forEach((element, index) => {
        if (observed.has(element)) return
        observed.add(element)
        element.setAttribute('data-zuri-reveal', '')
        if (element.matches('.zuri-carousel__item, .zuri-memory-card, .zuri-gallery-tile')) {
          const siblingIndex = Array.from(element.parentElement.children).indexOf(element)
          element.style.setProperty('--zuri-reveal-delay', `${Math.min(siblingIndex, 5) * 55}ms`)
        } else {
          element.style.setProperty('--zuri-reveal-delay', `${Math.min(index, 3) * 45}ms`)
        }
        observer.observe(element)
      })
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-zuri-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' })

    revealTargets()
    const mutationObserver = new MutationObserver(() => revealTargets())
    mutationObserver.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
      document.body.classList.remove('zuri-motion-ready')
    }
  }, [])

  return (
    <AuthProvider>
      {isInitialLoading && <BrandLoader />}
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
