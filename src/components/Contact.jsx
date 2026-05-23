import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './Contact.module.css'

const contactItems = [
  {
    icon: '✉',
    label: 'Email',
    value: 'ridmachalanavip@gmail.com',
    href: 'mailto:ridmachalanavip@gmail.com',
  },
  {
    icon: '◉',
    label: 'LinkedIn',
    value: 'ridma-chalana',
    href: 'https://linkedin.com/in/ridma-chalana-362903308',
  },
  {
    icon: '⟐',
    label: 'GitHub',
    value: 'NRCPerera',
    href: 'https://github.com/NRCPerera',
  },
]

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className={`section ${styles.contact}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">05 / Contact</div>
        <h2 className="section-title">Let's Connect</h2>
      </motion.div>

      <motion.p
        className={styles.contactIntro}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        Open to internship opportunities in Software Engineering, Data Science,
        and Cloud Engineering.
      </motion.p>

      <motion.div
        className={styles.availableBadge}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        <span className={styles.availableDot} />
        Available for 2026
      </motion.div>

      <div className={styles.contactGrid}>
        {contactItems.map((item, i) => (
          <motion.a
            key={item.label}
            className={styles.contactCard}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          >
            <div className={styles.contactIcon}>{item.icon}</div>
            <span className={styles.contactLabel}>{item.label}</span>
            <span className={styles.contactValue}>{item.value}</span>
          </motion.a>
        ))}
      </div>

      <div className={styles.footer}>
        <p className={styles.footerText}>
          © 2026 Ridma Chalana · Built with{' '}
          <span className={styles.footerAccent}>React</span> +{' '}
          <span className={styles.footerAccent}>Framer Motion</span>
        </p>
      </div>
    </section>
  )
}

export default Contact
