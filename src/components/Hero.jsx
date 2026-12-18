import { ArrowRight } from 'lucide-react'
import { Button, Profiles, ResumeButton } from './Shared'
import HeroVisual from './HeroVisual'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.role}>Software Engineer</p>
          <h1>Ridma Chalana<span>.</span></h1>
          <p className={styles.intro}>I build full-stack web and mobile applications. My AI research focuses on turning floor plans into construction estimates with computer vision.</p>
          <div className="actions">
            <Button href="#projects">Explore My Work <ArrowRight /></Button>
            <ResumeButton />
          </div>
          <Profiles />
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}
