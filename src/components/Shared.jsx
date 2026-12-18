import { ArrowUpRight, Download, Mail } from 'lucide-react'

const cv = import.meta.glob('../assets/cv.pdf', { eager: true, query: '?url', import: 'default' })['../assets/cv.pdf']

export function ResumeButton() {
  return cv
    ? <Button secondary href={cv} download="Ridma-Chalana-CV.pdf"><Download /> Download CV</Button>
    : <Button secondary href="mailto:ridmachalanavip@gmail.com?subject=CV%20request"><Mail /> Request CV</Button>
}

export function Reveal({ children, ...props }) {
  return <article {...props} data-reveal="">{children}</article>
}

export function Button({ href, secondary, children, ...props }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} className={secondary ? 'button secondary' : 'button'} {...props}>{children}</Tag>
}

export function Heading({ label, children }) {
  return (
    <header className="heading" data-reveal="">
      <span className="label">{label}</span>
      <h2>{children}</h2>
    </header>
  )
}

export function Badges({ items }) {
  return <ul className="badges">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function Brand() {
  return <a className="brand" href="#hero" aria-label="Ridma Chalana home">RC<span>.</span></a>
}

export function Profiles() {
  return (
    <div className="profiles">
      <a href="https://github.com/NRCPerera" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight /></a>
      <a href="https://linkedin.com/in/ridma-chalana-362903308" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a>
    </div>
  )
}
