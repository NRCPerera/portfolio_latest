import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function setup(root) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const targets = root.querySelectorAll('[data-reveal]')
    targets.forEach(trigger => {
      ScrollTrigger.create({
        trigger,
        start: 'top 96%',
        once: true,
        onEnter: () => trigger.classList.add('entered'),
      })
    })
    const refresh = () => ScrollTrigger.refresh()
    root.addEventListener('toggle', refresh, true)
    return () => {
      root.removeEventListener('toggle', refresh, true)
      targets.forEach(target => target.classList.remove('entered'))
    }
  })
  media.add('(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    gsap.to(root.querySelector('[data-parallax]'), {
      y: 36,
      ease: 'none',
      scrollTrigger: {
        trigger: root.querySelector('#hero'),
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  })
  return () => media.revert()
}
