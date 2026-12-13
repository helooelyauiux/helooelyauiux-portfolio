import { useState } from 'react'
import { burst } from '../fun'
import { Label } from './Shared'

const facts = [
  ['BASED IN', 'Philippines'],
  ['STUDYING', '3rd-year BSIT'],
  ['FOCUS', 'Web + UI/UX'],
]

export default function About() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section id="about" className="wrap section grid items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-[86px]">
      <div data-r="left" className="relative mx-auto w-full max-w-[420px]">
        <div className="pulse-glow absolute -inset-6 rounded-[56px] bg-violet/25 blur-3xl" aria-hidden />
        {/* Click the photo: it flips around and shows the other photo on its back */}
        <button
          type="button"
          onClick={(e) => { burst(e.currentTarget, 'var(--lilac)'); setFlipped((f) => !f) }}
          aria-label={flipped ? 'Flip photo back to color' : 'Flip photo to black and white'}
          aria-pressed={flipped}
          className="pulse relative block h-[480px] w-full cursor-pointer border-0 bg-transparent p-0 text-left transition-transform duration-300 hover:-translate-y-1 md:h-[540px]"
          style={{ perspective: '1400px' }}
        >
          <div
            className="relative size-full transition-transform duration-[800ms] ease-[cubic-bezier(.4,.2,.2,1)] motion-reduce:duration-0"
            style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          >
            <div
              aria-hidden={flipped}
              className="absolute inset-0 overflow-hidden rounded-[40px] border border-lilac/50 bg-panel shadow-[0_10px_30px_#00000066,0_0_20px_#8138ff26]"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            >
              <img src="/assets/about-color.jpg" alt="Portrait of elya" loading="lazy" draggable={false} className="size-full object-cover [object-position:50%_25%]" />
            </div>
            <div
              aria-hidden={!flipped}
              className="absolute inset-0 overflow-hidden rounded-[40px] border border-lilac/50 bg-panel shadow-[0_10px_30px_#00000066,0_0_20px_#8138ff26]"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <img src="/assets/about-bw.jpg" alt="Black and white portrait of elya" loading="lazy" draggable={false} className="size-full object-cover [object-position:50%_25%]" />
            </div>
          </div>
          <span className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-[11px] text-soft backdrop-blur">↻ click to flip</span>
        </button>
        <div className="pointer-events-none absolute -bottom-5 -right-3 z-10 rotate-3 rounded-2xl border border-line bg-surface/90 px-4 py-3 font-mono text-xs text-soft shadow-xl backdrop-blur md:-right-8">
          <span className="text-pink">●</span> 3rd year SoC student
        </div>
      </div>

      <div data-r="right">
        <Label accent="pink">ABOUT ME</Label>
        <h2 className="big !text-[clamp(2.2rem,4.6vw,3.9rem)] !font-semibold !text-fg">A little about me.</h2>
        <p className="lead mt-7 max-w-[560px]">
          I’m a 3rd-year BSIT student specializing in Web Development, with a growing interest in UI/UX design and app design. I enjoy exploring creative ideas, designing user interfaces, and finding ways to make digital experiences both visually appealing and easy to use. Outside of tech, I also enjoy photography, which allows me to express my creativity through a different lens.
        </p>
        <p className="acc-teal mt-8 inline-flex items-center gap-3 rounded-full border border-teal/60 bg-teal/10 px-5 py-2.5 font-mono text-sm">
          <i className="dot !size-2.5" />
          <span>Currently open to: <b className="font-normal text-teal">internships / freelance</b></span>
        </p>
        <dl className="mt-10 grid max-w-[560px] grid-cols-3 gap-4 border-t border-line pt-6">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[11px] tracking-widest text-muted">{k}</dt>
              <dd className="mt-1 text-[15px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
