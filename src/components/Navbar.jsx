import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Brand } from './Shared'
import styles from './Navbar.module.css'

const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
const sectionId = label => label === 'Home' ? 'hero' : label.toLowerCase()

function ThemeSwitch() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const next = light ? 'dark' : 'light'
  const label = `Switch to ${next} mode`

  function switchTheme() {
    const root = document.documentElement
    root.dataset.theme = next
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim()
    setLight(!light)
    try {
      localStorage.setItem('theme', next)
    } catch { /* The switch still works for this visit. */ }
  }

  return (
    <button type="button" className={styles.theme} aria-label={label} title={label} onClick={switchTheme}>
      {light ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const toggle = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 761px)')
    const close = () => setOpen(false)
    const outside = event => {
      if (!nav.current.contains(event.target)) close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])

  useEffect(() => {
    const sections = links.map(label => document.getElementById(sectionId(label)))
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= 120)
      setActive(atEnd ? 'Contact' : links[index] || 'Home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav ref={nav} className={styles.nav} aria-label="Main"
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <div className={`wrap ${styles.row}`} onClick={e => { if (e.target.closest('a')) setOpen(false) }}>
        <Brand />
        <button className={styles.toggle} ref={toggle} aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
          onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div id="navigation" className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(label => (
            <a key={label} href={'#' + sectionId(label)} aria-current={active === label ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <ThemeSwitch />
      </div>
    </nav>
  )
}
