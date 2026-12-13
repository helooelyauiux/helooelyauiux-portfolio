import { burst } from './fun'

/**
 * Site-wide fun interactions, all in one place:
 *  1. Click burst   - buttons (.btn) pop a little ring of dots when clicked
 *  2. Magnetic      - buttons (.btn) lean toward the pointer when it gets close
 *  3. Cursor ring   - a soft ring follows the pointer and grows over clickable things
 * Skipped for people who prefer reduced motion. Ring + magnetic are skipped on touch screens.
 * Returns a cleanup function.
 */
export function initInteractions() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const cleanups: Array<() => void> = []

  // 1. Click burst
  const onClick = (e: MouseEvent) => {
    const t = e.target
    if (!(t instanceof Element)) return
    const el = t.closest<HTMLElement>('.btn')
    if (!el) return
    burst(el, el.classList.contains('btn-amber') ? 'var(--amber)' : 'var(--lilac)')
  }
  document.addEventListener('click', onClick)
  cleanups.push(() => document.removeEventListener('click', onClick))

  // The rest only makes sense with a mouse
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => cleanups.forEach((f) => f())

  // 2. Magnetic buttons (uses the CSS `translate` property so it never fights the hover lift)
  let magnet: HTMLElement | null = null
  const releaseMagnet = () => {
    if (magnet) magnet.style.translate = ''
    magnet = null
  }

  // 3. Cursor ring
  const wrap = document.createElement('div')
  Object.assign(wrap.style, { position: 'fixed', left: '0', top: '0', width: '0', height: '0', pointerEvents: 'none', zIndex: '400' })
  wrap.setAttribute('aria-hidden', 'true')
  const ring = document.createElement('div')
  Object.assign(ring.style, {
    position: 'absolute', left: '0', top: '0', width: '34px', height: '34px', borderRadius: '50%',
    border: '1.5px solid var(--lilac)', transform: 'translate(-50%, -50%)', opacity: '0',
    transition: 'width .25s, height .25s, background .25s, opacity .25s',
  })
  const dot = document.createElement('div')
  Object.assign(dot.style, {
    position: 'absolute', left: '0', top: '0', width: '6px', height: '6px', borderRadius: '50%',
    background: 'var(--pink)', transform: 'translate(-50%, -50%)', opacity: '0', transition: 'opacity .25s',
  })
  wrap.append(ring, dot)
  document.body.appendChild(wrap)

  let x = -100, y = -100, rx = -100, ry = -100, raf = 0
  const loop = () => {
    rx += (x - rx) * 0.2
    ry += (y - ry) * 0.2
    ring.style.left = `${rx}px`
    ring.style.top = `${ry}px`
    dot.style.left = `${x}px`
    dot.style.top = `${y}px`
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  const hotSelector = 'a, button, [role="button"], .glow-card, .chip, input, textarea, summary'
  let hot = false
  const onMove = (e: PointerEvent) => {
    x = e.clientX
    y = e.clientY
    ring.style.opacity = '1'
    dot.style.opacity = '1'

    const t = e.target
    if (!(t instanceof Element)) return

    const nowHot = !!t.closest(hotSelector)
    if (nowHot !== hot) {
      hot = nowHot
      ring.style.width = ring.style.height = hot ? '58px' : '34px'
      ring.style.background = hot ? 'color-mix(in srgb, var(--lilac) 14%, transparent)' : 'transparent'
    }

    const btn = t.closest<HTMLElement>('.btn')
    if (btn !== magnet) releaseMagnet()
    if (btn) {
      const r = btn.getBoundingClientRect()
      btn.style.translate = `${(e.clientX - (r.left + r.width / 2)) * 0.18}px ${(e.clientY - (r.top + r.height / 2)) * 0.28}px`
      magnet = btn
    }
  }
  const onOut = (e: MouseEvent) => {
    if (e.relatedTarget) return // still inside the page
    ring.style.opacity = '0'
    dot.style.opacity = '0'
    releaseMagnet()
  }
  document.addEventListener('pointermove', onMove)
  document.addEventListener('mouseout', onOut)

  cleanups.push(() => {
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('mouseout', onOut)
    cancelAnimationFrame(raf)
    releaseMagnet()
    wrap.remove()
  })

  return () => cleanups.forEach((f) => f())
}
