import { useRef, useState } from 'react'
import { certifications } from '../data'
import { Arrow } from '../icons'
import { Label } from './Shared'

// How each card in the pile sits: 0 = front card, 1-3 = cards peeking out behind it.
const pose = [
  { x: 0, y: 0, r: 0, s: 1, o: 1 },
  { x: -8, y: 18, r: -3, s: 0.96, o: 1 },
  { x: 8, y: 34, r: 2.5, s: 0.92, o: 0.85 },
  { x: -4, y: 48, r: -1.5, s: 0.88, o: 0.6 },
]
const hidden = { x: 0, y: 48, r: 0, s: 0.85, o: 0 }

export default function Certifications() {
  const [i, setI] = useState(0)
  const [out, setOut] = useState<number | null>(null) // the card currently flying off the pile
  const timer = useRef<number | undefined>(undefined)
  if (!certifications.length) return null

  const total = certifications.length
  const many = total > 1

  const next = () => {
    if (!many) return
    window.clearTimeout(timer.current)
    setOut(i)
    setI((i + 1) % total)
    timer.current = window.setTimeout(() => setOut(null), 500)
  }

  return (
    <section id="certifications" className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      <div data-r="left" className="relative mx-auto w-full max-w-[400px] pb-14 pt-6">
        <div className="pointer-events-none absolute inset-x-6 top-10 bottom-10 rounded-full bg-violet/25 blur-3xl" aria-hidden />

        {/* All cards share one grid cell, so the pile is as tall as the tallest card */}
        <div className="relative grid">
          {certifications.map((c, n) => {
            const k = (n - i + total) % total
            const flying = out === n
            const front = k === 0 || flying
            const p = k < pose.length ? pose[k] : hidden
            const style = flying
              ? { transform: 'translate(125%, -24px) rotate(16deg)', opacity: 0, zIndex: 50 }
              : { transform: `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg) scale(${p.s})`, opacity: p.o, zIndex: 40 - k }

            return (
              <article
                key={c.title}
                aria-hidden={!front}
                onClick={k === 0 && !flying ? next : undefined}
                title={k === 0 && many ? 'Click to see the next certificate' : undefined}
                style={style}
                className={`col-start-1 row-start-1 flex flex-col rounded-[30px] border border-lilac/50 bg-panel p-6 shadow-[0_0_40px_#4b248e80] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
                  k === 0 && !flying ? (many ? 'cursor-pointer select-none' : '') : 'pointer-events-none'
                }`}
              >
                <div className={`flex flex-1 flex-col transition-opacity duration-500 ${front ? 'opacity-100' : 'opacity-0'}`}>
                  {c.image && (
                    <div className="aspect-[3/2] w-full overflow-hidden rounded-lg bg-white">
                      <img src={c.image} alt={`${c.title} certificate`} loading="lazy" draggable={false} className="size-full object-contain" />
                    </div>
                  )}
                  <h3 className="mt-7 text-xl font-bold leading-snug tracking-tight md:text-2xl">{c.title}</h3>
                  <p className="mt-1.5 font-mono text-xs text-soft">{c.date}</p>
                  <p className="mt-4 flex-1 text-[13px] leading-relaxed text-muted">{c.description}</p>
                  {c.link && (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={k === 0 ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      className="btn btn-amber mt-7 !h-11 !px-6 text-sm self-start"
                    >
                      View Certificate <Arrow className="size-5" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {many && (
          <div className="relative mt-12 flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Choose certificate">
              {certifications.map((x, n) => (
                <button
                  key={x.title}
                  type="button"
                  onClick={() => { window.clearTimeout(timer.current); setOut(null); setI(n) }}
                  aria-label={x.title}
                  aria-pressed={n === i}
                  className={`size-2.5 cursor-pointer rounded-full transition ${n === i ? 'scale-125 bg-amber' : 'bg-line hover:bg-muted'}`}
                />
              ))}
            </div>
            <p className="font-mono text-xs text-muted" aria-live="polite">{i + 1} / {total} · click the card for the next one</p>
          </div>
        )}
      </div>

      <div data-r="right">
        <Label accent="amber">CERTIFICATIONS</Label>
        <h2 className="big max-w-[620px] title-glow">
          Credentials that back up what I{' '}
          <em className="serif-accent text-amber [text-shadow:0_0_28px_#f59e0bb3]">design, build, and keep learning.</em>
        </h2>
        <p className="lead mt-7 max-w-[520px]">
          A small collection of certifications and courses that back up my skills, starting with the fundamentals of IT and growing from there.
        </p>
      </div>
    </section>
  )
}
