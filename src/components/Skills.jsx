import { Cloud, CodeXml, Database, BrainCircuit, PanelsTopLeft, Server } from 'lucide-react'
import { skillCategories } from '../data/skills'
import { Badges, Heading, Reveal } from './Shared'
import styles from './Skills.module.css'

const icons = {
  programming: CodeXml,
  frontend: PanelsTopLeft,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  research: BrainCircuit,
}

export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <Heading label="Skills">Tools and techniques</Heading>
      <div className={styles.skills}>
        {skillCategories.map(({ id, label, skills, context }) => {
          const Icon = icons[id]
          return (
            <Reveal key={id} className={styles.skill}>
              <h3><Icon aria-hidden="true" />{label}</h3>
              <Badges items={skills} />
              <p>{context}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
