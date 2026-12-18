import { ArrowUp } from 'lucide-react'
import { Brand } from './Shared'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <Brand />
      <small>© {new Date().getFullYear()} Ridma Chalana</small>
      <a href="#hero">Back to top <ArrowUp /></a>
    </footer>
  )
}
