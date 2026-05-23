import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { certifications } from '../data/certifications'
import styles from './Certifications.module.css'

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="certs" className={`section ${styles.certs}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">04 / Certifications</div>
        <h2 className="section-title">Credentials</h2>
      </motion.div>

      <div className={styles.certsGrid}>
        {/* AWS Panel */}
        <motion.div
          className={styles.certPanel}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className={styles.certPanelTitle}>
            <span className={styles.certIcon}>☁</span>
            {certifications.aws.title}
          </h3>
          <div className={styles.certTags}>
            {certifications.aws.certs.map((cert) => (
              <span key={cert} className={styles.certTag}>
                {cert}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Azure Panel */}
        <motion.div
          className={styles.certPanel}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <h3 className={styles.certPanelTitle}>
            <span className={styles.certIcon}>◈</span>
            {certifications.azure.title}
          </h3>
          <div className={styles.certTags}>
            {certifications.azure.certs.map((cert) => (
              <span key={cert} className={styles.certTag}>
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
