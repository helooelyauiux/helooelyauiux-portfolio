import type { Filter } from './data'

/** Which Projects filter a skill should open. `group` is the index in `skills`. */
export function skillFilter(name: string, group: number): Filter {
  if (name === 'Photography' || name === 'Visual Storytelling') return 'film photography'
  if (group === 0 || name === 'UX Research' || name === 'Accessibility') return 'ui-ux'
  return 'web'
}

/** Small burst of dots from the middle of an element. */
export function burst(el: HTMLElement, color: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = el.getBoundingClientRect()
  const cx = r.left + r.width / 2
  const cy = r.top + r.height / 2
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement('i')
    Object.assign(dot.style, {
      position: 'fixed', left: `${cx}px`, top: `${cy}px`, width: '8px', height: '8px', borderRadius: '50%',
      background: color, boxShadow: `0 0 10px ${color}`, pointerEvents: 'none', zIndex: '300',
    })
    document.body.appendChild(dot)
    const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.5
    const d = 46 + Math.random() * 40
    dot.animate(
      [{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.2)`, opacity: 0 }],
      { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' },
    ).onfinish = () => dot.remove()
  }
}

export function goToProjects() {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
}