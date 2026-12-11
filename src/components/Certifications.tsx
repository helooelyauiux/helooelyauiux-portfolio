import { useState } from 'react'
import { certifications } from '../data'
import { Arrow } from '../icons'
import { Label } from './Shared'

// Layered, rotated outlines that sit behind the card (the "fan" effect).
const layers = Array.from({ length: 14 }, (_, i) => i)

export default function Certifications() {
  const [i, setI] = useState(0)
  if (!certifications.length) return null

  const total = certifications.length
  const c = certifications[i % total]
  const many = total > 1
  const next = () => many && setI((n) => (n + 1) % total)

  return (
    <section id="certifications" className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      <style>{`
        @keyframes certturn {
          from { opacity: 0; transform: perspective(900px) rotateY(-75deg) rotate(-5deg) scale(.9); }
          to { opacity: 1; transform: perspective(900px) rotateY(0) rotate(0) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) { .cert-turn { animation: none !important; } }
      `}</style>

      <div data-r="left" className="relative mx-auto w-full max-w-[400px] py-10">
        {/* The fan spins a little every time the card turns */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center transition-transform duration-700 ease-out" style={{ transform: `rotate(${i * 28}deg)` }} aria-hidden>
          {layers.map((n) => (
            <span
              key={n}
              className="absolute h-[96%] w-[92%] rounded-[34px] border border-violet/45 bg-violet/[0.07] shadow-[0_0_18px_#8138ff40]"
              style={{ transform: `rotate(${n * 6.5}deg)` }}
            />
          ))}
        </div>

        <article
          key={i}
          onClick={next}
          title={many ? 'Click to see the next certificate' : undefined}
          className={`cert-turn relative rounded-[30px] border border-lilac/50 bg-panel p-6 shadow-[0_0_40px_#4b248e80] [animation:certturn_.55s_cubic-bezier(.2,.8,.2,1)] ${many ? 'cursor-pointer select-none' : ''}`}
        >
          {c.image && (
            <div className="aspect-[3/2] w-full overflow-hidden rounded-lg bg-white">
              <img src={c.image} alt={`${c.title} certificate`} loading="lazy" draggable={false} className="size-full object-contain" />
            </div>
          )}
          <h3 className="mt-7 min-h-[4.5rem] text-xl font-bold leading-snug tracking-tight md:text-2xl" aria-live="polite">{c.title}</h3>
          <p className="mt-1.5 font-mono text-xs text-soft">{c.date}</p>
          <p className="mt-4 min-h-[5.5rem] text-[13px] leading-relaxed text-muted">{c.description}</p>
          {c.link && (
            <a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn btn-amber mt-7 !h-11 !px-6 text-sm"
            >
              View Certificate <Arrow className="size-5" />
            </a>
          )}
        </article>

        {many && (
          <div className="relative mt-8 flex flex-col items-center gap-3">
            <div className="flex gap-2.5" role="group" aria-label="Choose certificate">
              {certifications.map((x, n) => (
                <button
                  key={x.title}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={x.title}
                  aria-pressed={n === i}
                  className={`size-2.5 cursor-pointer rounded-full transition ${n === i ? 'scale-125 bg-amber' : 'bg-line hover:bg-muted'}`}
                />
              ))}
            </div>
            <p className="font-mono text-xs text-muted">{i + 1} / {total} · click the card for the next one</p>
          </div>
        )}
      </div>

      <div data-r="right" className="order-first lg:order-none">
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