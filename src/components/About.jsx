import { Heading, Profiles, ResumeButton } from './Shared'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={`wrap section ${styles.about}`}>
      <div>
        <Heading label="About">How I work</Heading>
        <div className={styles.links}><ResumeButton /><Profiles /></div>
      </div>
      <div className={styles.story} data-reveal="">
        <p>I’m an information technology graduate who builds web and mobile applications and researches computer vision.</p>
        <p>I like working through a problem from the first requirements to the release. For GetFit, that meant designing the data model and API, building the mobile and admin interfaces, and connecting payments and notifications.</p>
        <p>My research asks how software can help people make sense of technical drawings. In Green Build, I worked on turning floor plans into construction quantity estimates.</p>
      </div>
    </section>
  )
}
