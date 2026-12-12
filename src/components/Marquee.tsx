import { skills } from '../data'

const colors = ['#a78bfa', '#2dd4bf', '#fbbf24']
const all = skills.flatMap(([, items], g) => items.map((name) => ({ name, c: colors[g % colors.length] })))
const extra = ['Photography', 'Accessibility', 'UX Research', 'Visual Storytelling'].map((name) => ({ name, c: '#f5449a' }))
const rowA = all.filter((_, i) => i % 2 === 0).concat(extra.slice(0, 2))
const rowB = all.filter((_, i) => i % 2 === 1).concat(extra.slice(2))

function Row({ items, reverse = false }: { items: { name: string; c: string }[]; reverse?: boolean }) {
  const loop = [...items, ...items, ...items, ...items]
  return (
    <div className="marquee relative overflow-hidden py-2">
      <div className={`marquee-track ${reverse ? 'marquee-rev' : ''} flex w-max items-center gap-3 pr-3`}>
        {loop.map((s, i) => (
          <span
            key={i}
            style={{ ['--g' as string]: s.c }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[color-mix(in_srgb,var(--g)_45%,transparent)] bg-[color-mix(in_srgb,var(--g)_10%,transparent)] px-5 py-2 font-mono text-sm text-fg"
          >
            <i className="size-2 rounded-full bg-[var(--g)] shadow-[0_0_8px_var(--g)]" />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div data-r className="relative mt-10 border-y border-line py-4" aria-hidden>
      <Row items={rowA} />
      <Row items={rowB} reverse />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  )
}