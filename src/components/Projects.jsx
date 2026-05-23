import { useState, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import styles from './Projects.module.css'

const Projects = () => {
  const [selected, setSelected] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const closeModal = useCallback(() => setSelected(null), [])

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') closeModal()
    },
    [closeModal]
  )

  return (
    <section id="projects" className={`section ${styles.projects}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label">03 / Projects</div>
        <h2 className="section-title">What I've Built</h2>
      </motion.div>

      <div className={styles.projectsGrid}>
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            className={styles.projectCard}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 * i }}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
          >
            <div className={styles.projectHeader}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <span className={styles.projectYear}>{project.year}</span>
            </div>
            <p className={styles.projectDesc}>{project.description}</p>
            <div className={styles.projectStack}>
              {project.stack.map((tech) => (
                <span key={tech} className={styles.stackTag}>
                  {tech}
                </span>
              ))}
            </div>
            <button
              className={styles.viewBtn}
              onClick={(e) => {
                e.stopPropagation()
                setSelected(project)
              }}
            >
              View Details
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.modalClose}
                onClick={closeModal}
                aria-label="Close modal"
              >
                ✕
              </button>
              <h3 className={styles.modalName}>{selected.name}</h3>
              <span className={styles.modalYear}>{selected.year}</span>
              <p className={styles.modalDesc}>{selected.description}</p>
              <div className={styles.modalStack}>
                {selected.stack.map((tech) => (
                  <span key={tech} className={styles.stackTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <ul className={styles.modalBullets}>
                {selected.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
