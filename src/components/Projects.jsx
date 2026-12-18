import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Code2, X } from 'lucide-react'
import { archive, featured } from '../data/projects'
import { Badges, Heading } from './Shared'
import styles from './Projects.module.css'

function External({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <ArrowUpRight /></a>
}

function tilt(event) {
  if (event.pointerType !== 'mouse' || event.buttons ||
    !window.matchMedia('(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - .5
  const y = (event.clientY - bounds.top) / bounds.height - .5
  card.style.setProperty('--pitch', -y * 3 + 'deg')
  card.style.setProperty('--yaw', x * 4 + 'deg')
}

function ProjectCard({ project, onOpen }) {
  const [image, alt] = project.images[0]
  return (
    <article className={styles.card} data-reveal="" onPointerMove={tilt}>
      <div className={styles.cover} data-project={project.slug}>
        <img loading="lazy" decoding="async" src={image} alt={alt} />
        {project.sample && <img loading="lazy" src={project.images[1][0]} alt="Predicted wall mask" />}
      </div>
      <div className={styles.body}>
        <small>{project.category}</small>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span className={styles.status}>{project.status}</span>
        <Badges items={project.stack.slice(0, 4)} />
        <div className={styles.links}>
          <a className={styles.view} href={'#project/' + project.slug}
            aria-label={'View Project: ' + project.name} onClick={event => onOpen(event, project)}>
            View Project <ArrowUpRight />
          </a>
          {project.github && <External href={project.github}>GitHub<span className="sr-only"> for {project.name}</span></External>}
        </div>
      </div>
    </article>
  )
}

function Gallery({ project }) {
  return (
    <section>
      <h4>{project.sample ? 'From drawing to quantities' : 'Application screenshots'}</h4>
      {project.sample && <p>{project.sample.note}</p>}
      <div className={styles.gallery} data-project={project.slug}>
        {project.images.map(([src, caption]) => (
          <figure key={src}>
            <a href={src} target="_blank" rel="noopener noreferrer" aria-label={'Open full image: ' + caption}>
              <img decoding="async" src={src} alt={caption} />
            </a>
            <figcaption>{caption} <ArrowUpRight /></figcaption>
          </figure>
        ))}
        {project.sample && (
          <dl>
            {project.sample.quantities.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

function CaseStudy({ project, onClose }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="study-title"
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === dialog.current) onClose() }}>
      <div className={styles.sheet}>
        <header>
          <small>{project.status} · {project.year}</small>
          <button aria-label="Close case study" onClick={onClose}><X /></button>
        </header>
        <h3 id="study-title">{project.name}</h3>
        <p>{project.description}</p>
        <Badges items={project.stack} />
        {project.github && (
          <div className={styles.links}>
            <External href={project.github}><Code2 /> GitHub</External>
            {project.links?.map(([label, url]) => <External key={url} href={url}>{label}</External>)}
          </div>
        )}
        <div className={styles.columns}>
          <section><h4>Problem</h4><p>{project.problem}</p></section>
          <section><h4>Solution</h4><p>{project.solution}</p></section>
        </div>
        <section className={styles.role}><h4>My contribution</h4><p>{project.contribution}</p></section>
        <Gallery project={project} />
        <section><h4>Architecture</h4><p>{project.architecture}</p></section>
        <section><h4>Engineering challenge</h4><p>{project.challenge}</p></section>
        <section><h4>Results</h4><p>{project.result}</p></section>
      </div>
    </dialog>
  )
}

function currentStudy() {
  return featured.find(project => location.hash === '#project/' + project.slug)
}

export default function Projects() {
  const [selected, setSelected] = useState(currentStudy)
  useEffect(() => {
    const sync = () => setSelected(currentStudy())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function open(event, project) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    history.pushState({ fromProjects: true }, '', event.currentTarget.hash)
    setSelected(project)
  }

  function close() {
    if (history.state?.fromProjects) history.back()
    else {
      history.replaceState(null, '', '#projects')
      setSelected(null)
      document.getElementById('projects').scrollIntoView({ behavior: 'instant' })
    }
  }

  return (
    <section className="wrap section" id="projects">
      <Heading label="Projects">Selected work</Heading>
      <div className={styles.cards}>
        {featured.map(project => <ProjectCard key={project.id} project={project} onOpen={open} />)}
      </div>
      <div className={styles.archive}>
        <h3>More projects</h3>
        {archive.map(project => (
          <details key={project.id}>
            <summary>{project.name} <small>{project.year}</small></summary>
            <p>{project.description}</p>
            <Badges items={project.stack} />
            <ul className={styles.notes}>{project.bullets.map(item => <li key={item}>{item}</li>)}</ul>
            {project.github && <div className={styles.links}><External href={project.github}>GitHub</External></div>}
          </details>
        ))}
      </div>
      {selected && <CaseStudy key={selected.id} project={selected} onClose={close} />}
    </section>
  )
}
