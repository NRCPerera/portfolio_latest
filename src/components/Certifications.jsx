import { certifications } from '../data/certifications'
import { Heading } from './Shared'
import styles from './Certifications.module.css'

export default function Certifications() {
  return (
    <section className="wrap section" id="certs">
      <Heading label="Professional development">Cloud training</Heading>
      <div className="grid" data-reveal="">
        {Object.values(certifications).map(({ title, certs }) => (
          <details key={title} className={`panel ${styles.group}`}>
            <summary>{title}</summary>
            <ul>{certs.map(cert => <li key={cert}>{cert}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  )
}
