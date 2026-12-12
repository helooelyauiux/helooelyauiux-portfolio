import { useEffect, useRef, useState } from 'react'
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
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null) // enlarged certificate image
  const timer = useRef<number | undefined>(undefined)

  // Close the enlarged image with the Escape key
  useEffect(() => {
    if (!zoom) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom])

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

  const go = (n: number) => {
    window.clearTimeout(timer.current)
    setOut(null)
    setI(n)
  }

  const prev = () => go((i - 1 + total) % total)

  return (
    <section id="certifications" className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
      {/* ---------- Left: text + controls ---------- */}
      <div data-r="left">
        <Label accent="amber">CERTIFICATIONS</Label>
        <h2 className="big max-w-[620px] title-glow">
          Credentials that back up what I{' '}
          <em className="serif-accent text-amber [text-shadow:0_0_18px_#f59e0b59]">design, build, and keep learning.</em>
        </h2>
        <p className="lead mt-7 max-w-[520px]">
          A small collection of certifications and courses that back up my skills, starting with the fundamentals of IT and growing from there.
        </p>

        {many && (
          <div className="mt-10 flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous certificate"
                className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-line text-white transition hover:border-amber hover:text-amber"
              >
                <Arrow className="size-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next certificate"
                className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-amber text-black shadow-[0_0_22px_#f59e0b59] transition hover:brightness-110"
              >
                <Arrow className="size-5" />
              </button>
              <p className="ml-2 font-mono text-sm text-white" aria-live="polite">
                {i + 1} <span className="text-soft">/ {total}</span>
              </p>
            </div>

            {/* Progress bar: one clickable segment per certificate */}
            <div className="flex max-w-[360px] gap-1.5" role="group" aria-label="Choose certificate">
              {certifications.map((x, n) => (
                <button
                  key={x.title}
                  type="button"
                  onClick={() => go(n)}
                  aria-label={x.title}
                  aria-pressed={n === i}
                  className="group flex-1 cursor-pointer py-3"
                >
                  <span
                    className={`block h-1 rounded-full transition ${
                      n === i ? 'bg-amber shadow-[0_0_10px_#f59e0b]' : n < i ? 'bg-amber/45' : 'bg-line group-hover:bg-muted'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ---------- Right: the card pile ---------- */}
      <div data-r="right" className="relative mx-auto w-full max-w-[560px] pb-14 pt-6">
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
                style={style}
                className={`col-start-1 row-start-1 flex flex-col rounded-[30px] border border-lilac/50 bg-panel p-5 shadow-[0_0_40px_#4b248e80] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none md:p-6 ${
                  k === 0 && !flying ? '' : 'pointer-events-none'
                }`}
              >
                <div className={`flex flex-1 flex-col transition-opacity duration-500 ${front ? 'opacity-100' : 'opacity-0'}`}>
                  {c.image && (
                    <button
                      type="button"
                      onClick={() => setZoom({ src: c.image!, alt: `${c.title} certificate` })}
                      tabIndex={k === 0 ? 0 : -1}
                      aria-label={`Enlarge ${c.title} certificate`}
                      className="aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl bg-white"
                    >
                      <img src={c.image} alt={`${c.title} certificate`} loading="lazy" draggable={false} className="size-full object-contain" />
                    </button>
                  )}

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold leading-snug tracking-tight md:text-2xl">{c.title}</h3>
                  </div>
                  <p className="mt-1.5 font-mono text-sm text-amber">{c.date}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-soft">{c.description}</p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {c.link && (
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={k === 0 ? 0 : -1}
                        className="btn btn-amber !h-12 !px-6 text-sm"
                      >
                        View Certificate <Arrow className="size-5" />
                      </a>
                    )}
                    {c.image && (
                      <button
                        type="button"
                        onClick={() => setZoom({ src: c.image!, alt: `${c.title} certificate` })}
                        tabIndex={k === 0 ? 0 : -1}
                        className="h-12 cursor-pointer rounded-full border border-lilac/50 px-6 text-sm font-medium text-white transition hover:border-amber hover:text-amber"
                      >
                        Enlarge image
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* ---------- Enlarged image ---------- */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate image"
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 md:p-10"
        >
          <img src={zoom.src} alt={zoom.alt} className="max-h-full max-w-full rounded-lg bg-white object-contain" />
          <button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex size-12 cursor-pointer items-center justify-center rounded-full bg-panel text-xl text-white"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  )
}