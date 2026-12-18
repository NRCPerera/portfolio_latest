import { ArrowUpRight } from 'lucide-react'
import { Heading, Profiles } from './Shared'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section className={`wrap section ${styles.contact}`} id="contact">
      <Heading label="Contact">Let’s talk engineering.</Heading>
      <p>Get in touch about software engineering roles, mobile development, or applied AI research.</p>
      <a href="mailto:ridmachalanavip@gmail.com">ridmachalanavip@gmail.com <ArrowUpRight /></a>
      <Profiles />
    </section>
  )
}
