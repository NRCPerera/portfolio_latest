import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'
import { Pause, Play } from 'lucide-react'
import loop from './rings.mp4'

const Scene = lazy(() => import('./HeroScene'))
const motionQuery = '(prefers-reduced-motion: reduce)'

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}

export default function HeroVisual() {
  const root = useRef(null)
  const video = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [mode, setMode] = useState('poster')
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(() =>
    matchMedia(motionQuery).matches || Boolean(navigator.connection?.saveData) ||
    navigator.deviceMemory <= 2 || /^(slow-)?2g$/.test(navigator.connection?.effectiveType)
  )
  const active = visible && !paused
  const fallback = useCallback(() => {
    setReady(false)
    setMode('video')
  }, [])

  useEffect(() => {
    const motion = matchMedia(motionQuery)
    const preferenceChanged = () => setPaused(motion.matches)
    let inView = false
    function update() {
      setVisible(inView && !document.hidden && !document.querySelector('dialog[open]'))
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer.observe(root.current)
    const dialogs = new MutationObserver(update)
    dialogs.observe(document.getElementById('projects'), { childList: true })
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', preferenceChanged)
    return () => {
      observer.disconnect()
      dialogs.disconnect()
      document.removeEventListener('visibilitychange', update)
      motion.removeEventListener('change', preferenceChanged)
    }
  }, [])

  useEffect(() => {
    if (active && mode === 'poster') setMode(supportsWebGL() ? 'webgl' : 'video')
  }, [active, mode])

  useEffect(() => {
    if (mode !== 'video' || !active) return
    const player = video.current
    let cancelled = false
    player.play().catch(() => {
      if (!cancelled) setPaused(true)
    })
    return () => {
      cancelled = true
      player.pause()
    }
  }, [mode, active])

  useEffect(() => {
    if (!active || mode !== 'webgl') return
    function move(event) {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = 2 * event.clientX / window.innerWidth - 1
      pointer.current.y = 2 * event.clientY / window.innerHeight - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [active, mode])

  return (
    <div ref={root} className={styles.visual} data-parallax="" data-ready={ready}>
      <button className={styles.control} aria-label={paused ? 'Play 3D animation' : 'Pause 3D animation'}
        onClick={() => setPaused(value => !value)}>
        {paused ? <><Play /> Play</> : <Pause />}
      </button>
      {mode === 'webgl' && (
        <SceneBoundary onFailure={fallback}>
          <Suspense fallback={null}>
            <Scene pointer={pointer} active={active} onReady={() => setReady(true)} onFailure={fallback} />
          </Suspense>
        </SceneBoundary>
      )}
      {mode === 'video' && (
        <video ref={video} src={loop} muted loop playsInline aria-hidden="true"
          onPlaying={() => setReady(true)}
          onError={() => { setReady(false); setPaused(true); setMode('poster') }} />
      )}
    </div>
  )
}
