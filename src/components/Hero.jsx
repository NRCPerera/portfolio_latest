import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'
import styles from './Hero.module.css'

const roles = ['Software Engineer', 'Data Scientist', 'Cloud Engineer']

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex]

    if (!isDeleting && displayText === currentRole) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
      return
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const speed = isDeleting ? 40 : 80

    timeoutRef.current = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      )
    }, speed)

    return () => clearTimeout(timeoutRef.current)
  }, [displayText, isDeleting, roleIndex])

  // Magnetic button effect
  const handleMagnetic = useCallback((e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }, [])

  const resetMagnetic = useCallback((e) => {
    e.currentTarget.style.transform = 'translate(0, 0)'
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <ParticleCanvas />

      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className={styles.orbitContainer}>
          <div className={styles.orbitRing} />
          <div className={styles.orbitRing2} />
          <motion.h1
            className={styles.heroName}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Ridma Chalana
            <span className={`${styles.glitchLayer} ${styles.glitchCyan}`} aria-hidden="true">
              Ridma Chalana
            </span>
            <span className={`${styles.glitchLayer} ${styles.glitchAmber}`} aria-hidden="true">
              Ridma Chalana
            </span>
          </motion.h1>
        </div>

        <motion.div
          className={styles.roleWrapper}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className={styles.roleText}>
            {displayText}
            <span className={styles.cursor} />
          </span>
        </motion.div>

        <motion.p
          className={styles.heroSub}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Building systems that scale · Training models that learn · Architecting clouds that hold
        </motion.p>

        <motion.div
          className={styles.ctaGroup}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <a
            href="#projects"
            className={styles.ctaPrimary}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className={styles.ctaGhost}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
          >
            Contact Info
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine} />
      </motion.div>
    </section>
  )
}

export default Hero
