import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { skillCategories } from '../data/skills'
import styles from './Skills.module.css'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className={`section ${styles.skills}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">02 / Skills</div>
        <h2 className="section-title">Tech Arsenal</h2>
      </motion.div>

      <div className={styles.skillsGrid}>
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            className={styles.skillCard}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 * i }}
          >
            <div className={styles.skillCardHeader}>
              <div className={styles.skillIcon}>{cat.icon}</div>
              <h3 className={styles.skillLabel}>{cat.label}</h3>
            </div>
            <div className={styles.skillTags}>
              {cat.skills.map((skill) => (
                <span key={skill} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
