import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'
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
  const [mode, setMode] = useState('idle')
  const [active, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia(motionQuery).matches)
  const fallback = useCallback(() => {
    setReady(false)
    setMode('video')
  }, [])

  useEffect(() => {
    const motion = matchMedia(motionQuery)
    const preferenceChanged = () => setReduced(motion.matches)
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
    if (active && mode === 'idle') setMode(supportsWebGL() ? 'webgl' : 'video')
  }, [active, mode])

  useEffect(() => {
    if (mode !== 'video' || !active) return
    const player = video.current
    let cancelled = false
    player.playbackRate = reduced ? .5 : 1
    function clearRetry() {
      window.removeEventListener('pointerdown', play)
      window.removeEventListener('keydown', play)
    }
    function play() {
      clearRetry()
      player.play().catch(error => {
        if (cancelled) return
        setReady(false)
        if (error.name === 'NotAllowedError') {
          window.addEventListener('pointerdown', play)
          window.addEventListener('keydown', play)
        }
      })
    }
    play()
    return () => {
      cancelled = true
      clearRetry()
      player.pause()
    }
  }, [mode, active, reduced])

  useEffect(() => {
    if (reduced || !active || mode !== 'webgl') return
    function move(event) {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = 2 * event.clientX / window.innerWidth - 1
      pointer.current.y = 2 * event.clientY / window.innerHeight - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [active, mode, reduced])

  return (
    <div ref={root} className={styles.visual} data-parallax="" data-ready={ready} aria-hidden="true">
      {mode === 'webgl' && (
        <SceneBoundary onFailure={fallback}>
          <Suspense fallback={null}>
            <Scene reduced={reduced} pointer={pointer} active={active} onReady={() => setReady(true)} onFailure={fallback} />
          </Suspense>
        </SceneBoundary>
      )}
      {mode === 'video' && (
        <video ref={video} src={loop} muted loop playsInline disablePictureInPicture controls={false}
          onPlaying={() => setReady(true)}
          onError={() => setReady(false)} />
      )}
    </div>
  )
}
