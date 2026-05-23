import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './About.module.css'

const stats = [
  { value: '6+', label: 'Projects' },
  { value: '3', label: 'Specializations' },
  { value: '10+', label: 'Certifications' },
  { value: '2026', label: 'Graduate' },
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className={`section ${styles.about}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">01 / About</div>
        <h2 className="section-title">Who I Am</h2>
      </motion.div>

      <div className={styles.aboutGrid}>
        <motion.div
          className={styles.bioSection}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className={styles.bioText}>
            I'm a final-year IT undergraduate at{' '}
            <span className={styles.bioHighlight}>SLIIT, Sri Lanka</span>,
            building full-stack systems, training ML models, and architecting
            cloud infrastructure. I work across three tracks:{' '}
            <span className={styles.bioHighlight}>Software Engineering</span>,{' '}
            <span className={styles.bioHighlight}>Data Science</span>, and{' '}
            <span className={styles.bioHighlight}>Cloud</span> — and I care
            about shipping things that work.
          </p>
        </motion.div>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className={styles.statCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
