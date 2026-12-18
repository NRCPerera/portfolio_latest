import { useEffect } from 'react'

export default function useScrollMotion(main) {
  useEffect(() => {
    const root = main.current
    const preference = matchMedia('(prefers-reduced-motion: no-preference)')
    let disposed = false
    let cleanup
    async function load() {
      if (!preference.matches) return
      preference.removeEventListener('change', load)
      try {
        const { setup } = await import('./scrollMotion')
        if (!disposed) cleanup = setup(root)
      } catch (error) {
        console.warn('Scroll effects unavailable', error)
      }
    }
    preference.addEventListener('change', load)
    load()
    return () => {
      disposed = true
      preference.removeEventListener('change', load)
      cleanup?.()
    }
  }, [main])
}
