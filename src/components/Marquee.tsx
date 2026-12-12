import { useEffect, useRef } from 'react'
import { skills, type Filter } from '../data'
import { burst, goToProjects, skillFilter } from '../fun'

type Item = { name: string; c: string; f: Filter }

const colors = ['#a78bfa', '#2dd4bf', '#fbbf24']
const all: Item[] = skills.flatMap(([, items], g) => items.map((name) => ({ name, c: colors[g % colors.length], f: skillFilter(name, g) })))
const extra: Item[] = ['Photography', 'Accessibility', 'UX Research', 'Visual Storytelling'].map((name) => ({ name, c: '#f5449a', f: skillFilter(name, -1) }))
const rowA = all.filter((_, i) => i % 2 === 0).concat(extra.slice(0, 2))
const rowB = all.filter((_, i) => i % 2 === 1).concat(extra.slice(2))

function Row({ items, dir, onPick }: { items: Item[]; dir: 1 | -1; onPick: (f: Filter) => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const moved = useRef(0)

  useEffect(() => {
    const w = wrap.current!, t = track.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0, cur = dir * 0.8, hover = false, drag = false, lastX = 0, lastY = scrollY, raf = 0
    const tick = () => {
      const dy = scrollY - lastY
      lastY = scrollY
      if (!drag) {
        const target = dir * (hover ? 0.15 : 0.8) + dir * Math.min(Math.abs(dy), 60) * 0.35
        cur += (target - cur) * 0.07
        x += cur
      }
      const half = t.scrollWidth / 2
      if (x <= -half) x += half
      if (x > 0) x -= half
      t.style.transform = `translate3d(${x}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    const down = (e: PointerEvent) => { drag = true; moved.current = 0; lastX = e.clientX; w.style.cursor = 'grabbing' }
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; x += dx; moved.current += Math.abs(dx); cur = dx }
    const up = () => { drag = false; w.style.cursor = '' }
    const enter = () => { hover = true }
    const leave = () => { hover = false }
    w.addEventListener('pointerdown', down)
    w.addEventListener('pointerenter', enter)
    w.addEventListener('pointerleave', leave)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      w.removeEventListener('pointerdown', down)
      w.removeEventListener('pointerenter', enter)
      w.removeEventListener('pointerleave', leave)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
    }
  }, [dir])

  const loop = [...items, ...items, ...items, ...items]
  return (
    <div ref={wrap} className="relative cursor-grab select-none overflow-hidden py-2 [touch-action:pan-y]">
      <div ref={track} className="flex w-max items-center gap-3 pr-3 will-change-transform">
        {loop.map((s, i) => {
          const first = i < items.length
          return (
            <button
              key={i}
              type="button"
              tabIndex={first ? 0 : -1}
              aria-hidden={first ? undefined : true}
              aria-label={first ? `${s.name}: see related projects` : undefined}
              style={{ ['--g' as string]: s.c }}
              onClick={(e) => {
                if (moved.current > 6) return
                burst(e.currentTarget, s.c)
                onPick(s.f)
                setTimeout(goToProjects, 350)
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[color-mix(in_srgb,var(--g)_45%,transparent)] bg-[color-mix(in_srgb,var(--g)_10%,transparent)] px-5 py-2 font-mono text-sm text-fg transition duration-300 hover:-translate-y-1.5 hover:-rotate-3 hover:scale-110 hover:border-[var(--g)] hover:shadow-[0_0_22px_var(--g)] active:scale-95"
            >
              <i className="size-2 rounded-full bg-[var(--g)] shadow-[0_0_8px_var(--g)]" />
              {s.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Marquee({ onPick }: { onPick: (f: Filter) => void }) {
  return (
    <div data-r className="relative mt-10 border-y border-line py-4" role="group" aria-label="Skills. Click one to see related projects.">
      <Row items={rowA} dir={-1} onPick={onPick} />
      <Row items={rowB} dir={1} onPick={onPick} />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  )
}