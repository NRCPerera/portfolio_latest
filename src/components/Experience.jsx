import { BriefcaseBusiness, GraduationCap, ScanLine, Smartphone, ArrowUpRight } from 'lucide-react'
import { featured } from '../data/projects'
import { Heading, Reveal } from './Shared'
import styles from './Experience.module.css'

const getFit = featured.find(project => project.slug === 'getfit')
const research = featured.find(project => project.slug === 'green-build')

function Internship() {
  const now = new Date()
  const month = now.getFullYear() * 12 + now.getMonth()
  const ongoing = month >= 2026 * 12 + 9 && month <= 2027 * 12 + 3

  return (
    <Reveal className={styles.entry}>
      <BriefcaseBusiness aria-hidden="true" />
      <div>
        <div className={styles.meta}>
          <span><time dateTime="2026-10">October 2026</time> – <time dateTime="2027-04">April 2027</time></span>
          {ongoing && <span className={styles.current}>Ongoing</span>}
        </div>
        <h3>Software Engineering Intern</h3>
        <strong>Protonest</strong>
        <p>I implemented a staged workspace for reviewing software requirements. I added review flags and redrafting controls so reviewers could resolve conflicts and revise individual sections.</p>
        <p>I also worked on draft quality checks, caching extracted facts, and Markdown export.</p>
      </div>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section className="wrap section" id="experience">
      <Heading label="Experience">Work &amp; education</Heading>
      <div className={styles.timeline}>
        <Internship />
        <Reveal className={styles.entry} id="education">
          <GraduationCap aria-hidden="true" />
          <div>
            <div className={styles.meta}>Education · Completed</div>
            <h3>BSc (Hons) in Information Technology</h3>
            <strong>Sri Lanka Institute of Information Technology (SLIIT)</strong>
          </div>
        </Reveal>
      </div>
      <div className="grid">
        <Reveal className={`panel ${styles.highlight}`} id="research">
          <span><ScanLine /> Group research</span>
          <h3>Automated quantity takeoff</h3>
          <p>My part of Green Build combined wall segmentation with door and window detection to estimate net wall area from 2D drawings.</p>
          <div><a href={research.github} target="_blank" rel="noopener noreferrer">Research code <ArrowUpRight /></a></div>
        </Reveal>
        <Reveal className={`panel ${styles.highlight}`} id="achievements">
          <span><Smartphone /> Professional achievement</span>
          <h3>GetFit launched on iOS and Android</h3>
          <p>The released membership platform connects 25+ mobile screens to 30+ API endpoints and a web dashboard for gym staff.</p>
          <div>
            {getFit.links.filter(([, url]) => !url.startsWith('https://github.com')).map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight /></a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
