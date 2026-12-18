import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'
import { Pause, Play } from 'lucide-react'

const Scene = lazy(() => import('./HeroScene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function HeroVisual() {
  const root = useRef(null)
  const supported = useRef(undefined)
  const pointer = useRef({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [paused, setPaused] = useState(() =>
    matchMedia('(max-width: 760px)').matches || Boolean(navigator.connection?.saveData) ||
    navigator.deviceMemory <= 2 || /^(slow-)?2g$/.test(navigator.connection?.effectiveType)
  )
  const fail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    if (failed) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const element = root.current
    let visible = false
    function update() {
      const play = visible && !document.hidden && !motion.matches && !paused &&
        !document.querySelector('dialog[open]')
      if (play && supported.current === undefined) {
        const context = document.createElement('canvas').getContext('webgl2')
        supported.current = Boolean(context)
        if (!supported.current) setFailed(true)
        context?.getExtension('WEBGL_lose_context')?.loseContext()
      }
      if (play && supported.current) setEnabled(true)
      if (motion.matches) {
        setEnabled(false)
        setReady(false)
      }
      setActive(Boolean(play && supported.current))
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(element)
    const dialogs = new MutationObserver(update)
    dialogs.observe(document.getElementById('projects'), { childList: true })
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      dialogs.disconnect()
      document.removeEventListener('visibilitychange', update)
      motion.removeEventListener('change', update)
    }
  }, [failed, paused])

  useEffect(() => {
    if (!active || failed) return
    function move(event) {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = 2 * event.clientX / window.innerWidth - 1
      pointer.current.y = 2 * event.clientY / window.innerHeight - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [active, failed])

  return (
    <div ref={root} className={styles.visual} data-parallax="" data-ready={ready && !failed}>
      {!failed && (
        <button className={styles.control} aria-label={paused ? 'Play 3D animation' : 'Pause 3D animation'}
          onClick={() => setPaused(value => !value)}>
          {paused ? <Play /> : <Pause />}
        </button>
      )}
      {enabled && !failed && (
        <SceneBoundary onFailure={fail}>
          <Suspense fallback={null}>
            <Scene pointer={pointer} active={active && !paused} onReady={() => setReady(true)} onFailure={fail} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  )
}
