import { useState } from 'react'
import { education, services, skills, type Filter } from '../data'
import { Arrow, Camera, Code, Layers, Layout } from '../icons'
import { burst, goToProjects, skillFilter } from '../fun'
import { Label } from './Shared'

const icons = { code: Code, layout: Layout, layers: Layers, camera: Camera }

export default function Skills({ onPick }: { onPick: (f: Filter) => void }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="skills" className="wrap section">
      <Label accent="teal" data-r>WHAT I DO</Label>
      <h2 className="big max-w-[915px] title-glow" data-r>Ideas, shaped into useful things.</h2>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <a
              key={s.n}
              href="#projects"
              onClick={() => onPick(s.filter)}
              data-r
              style={{ ['--d' as string]: `${i * 0.08}s` }}
              className={`glow-card spot acc-${s.accent} group flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[26px] p-6 lg:min-h-[371px]`}
            >
              <div className="relative z-[2] flex items-start justify-between">
                <span className="grid size-[56px] place-items-center rounded-xl border border-[var(--c)] bg-[color-mix(in_srgb,var(--glow)_65%,transparent)] text-white shadow-[inset_0_0_7px_#ffffff80] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-7" />
                </span>
                <b className="font-mono text-lg font-normal tracking-wider text-muted">{s.n}</b>
              </div>
              <div className="relative z-[2]">
                <h3 className="text-[25px] font-medium">{s.title}</h3>
                <p className="mt-2 max-w-[275px] text-sm leading-snug text-muted">{s.text}</p>
                <span className="mt-8 flex justify-end">
                  <span className="grid size-[56px] place-items-center rounded-xl border border-[var(--c)] bg-[color-mix(in_srgb,var(--glow)_65%,transparent)] text-white">
                    <Arrow className="w-7 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </span>
              </div>
            </a>
          )
        })}
      </div>
    <div className="mt-24 grid items-start gap-10 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-14">
      <div data-r="left" className="xl:sticky xl:top-32">
        <Label accent="indigo">MY SKILLS</Label>
        <h2 className="big max-w-[615px] !text-fg">Designer <em className="serif-accent text-lilac [text-shadow:0_0_26px_#8138ffaa]">Hands.</em></h2>
        <p className="lead mt-7 max-w-[491px]">I care about the whole product: how it looks, how it works, and how it feels to use.</p>
      </div>

      <div data-r="right" className="rounded-[40px] border border-line bg-panel p-7 shadow-[0_0_22px_1px_#4b248e,inset_0_0_40px_#4b248e59] md:rounded-[56px] md:p-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
          <div>
            <h3 className="mb-6 font-mono text-sm uppercase tracking-[0.08em] text-soft">Education</h3>
            <ol className="relative ml-2 border-l border-line">
              {education.map((e, i) => {
                const on = open === i
                return (
                  <li key={e.title} className="relative pb-3 pl-7 last:pb-0">
                    <span className={`absolute -left-[7px] top-4 size-3.5 rounded-full border-2 border-panel transition-all duration-300 ${on ? 'scale-125 bg-pink shadow-[0_0_14px_#f5449a]' : 'bg-lilac/70'}`} aria-hidden />
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-expanded={on}
                      aria-controls={`edu-${i}`}
                      className={`block w-full cursor-pointer rounded-2xl px-4 py-3 text-left transition-colors ${on ? 'bg-fg/10' : 'hover:bg-fg/5'}`}
                    >
                      <span className="font-mono text-xs tracking-wider text-lilac">{e.tag}</span>
                      <span className="mt-1 block text-xl font-medium leading-tight">{e.title}</span>
                    </button>
                    <div id={`edu-${i}`} className={`grid transition-[grid-template-rows] duration-300 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className="px-4 pt-2 text-sm leading-relaxed text-soft">{e.text}</p>
                        {e.extra && (
                          <ul className="mt-2 space-y-1.5 px-4 pb-2 text-sm text-soft">
                            {e.extra.map((x) => <li key={x} className="flex gap-2"><span className="text-pink" aria-hidden>›</span>{x}</li>)}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
          <div>
            <h3 className="mb-6 font-mono text-sm uppercase tracking-[0.08em] text-soft">Skills</h3>
            <div className="grid gap-6">
              {skills.map(([group, items], i) => {
                const c = ['#a78bfa', '#2dd4bf', '#fbbf24'][i % 3]
                return (
                  <div key={group} style={{ ['--g' as string]: c }}>
                    <h4 className="mb-3 flex items-center gap-2.5 font-mono text-sm tracking-wide text-fg">
                      <i className="size-2.5 rounded-full bg-[var(--g)] shadow-[0_0_10px_var(--g)]" aria-hidden />{group}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {items.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={(e) => { burst(e.currentTarget, c); onPick(skillFilter(s, i)); setTimeout(goToProjects, 350) }}
                          aria-label={`${s}: see related projects`}
                          className="cursor-pointer rounded-full border border-[color-mix(in_srgb,var(--g)_45%,transparent)] bg-[color-mix(in_srgb,var(--g)_12%,transparent)] px-3.5 py-1 font-mono text-[13px] text-fg transition duration-300 hover:-translate-y-1 hover:-rotate-2 hover:scale-110 hover:border-[var(--g)] hover:shadow-[0_0_16px_var(--g)] active:scale-95"
                        >{s}</button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <a href="#projects" className="btn btn-amber mt-10">Explore my work <Arrow className="w-6" /></a>
      </div>
    </div>
    </section>
  )
}