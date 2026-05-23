import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import styles from './Navbar.module.css'

const navItems = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Skills', href: '#skills', index: '02' },
  { label: 'Projects', href: '#projects', index: '03' },
  { label: 'Certifications', href: '#certs', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <motion.nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className={styles.navInner}>
        <a href="#hero" className={styles.logo}>
          RC<span className={styles.logoDot}>.</span>
        </a>

        <ul className={styles.navLinks}>
          {navItems.map((item, i) => (
            <li key={item.label}>
              <motion.a
                href={item.href}
                className={styles.navLink}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * i + 0.3, duration: 0.4 }}
              >
                <span className={styles.navIndex}>{item.index}</span>
                {item.label}
              </motion.a>
            </li>
          ))}
        </ul>

        <div
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          role="button"
          tabIndex={0}
        >
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={styles.mobileLink}
            onClick={handleLinkClick}
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}

export default Navbar
