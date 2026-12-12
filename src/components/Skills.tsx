import { education, services, skills, type Filter } from '../data'
import { Arrow, Camera, Code, Layers, Layout } from '../icons'
import { Label } from './Shared'

const icons = { code: Code, layout: Layout, layers: Layers, camera: Camera }

export default function Skills({ onPick }: { onPick: (f: Filter) => void }) {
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

        <div data-r="right" className="grid gap-12 rounded-[40px] border border-line bg-panel p-7 shadow-[0_0_22px_1px_#4b248e,inset_0_0_40px_#4b248e59] md:grid-cols-2 md:gap-x-16 md:rounded-[56px] md:p-14">
          <div className="md:row-span-2">
            <h3 className="mb-1.5 font-mono text-sm uppercase tracking-[0.08em] text-soft">Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.title} className="border-t border-line py-5 first:border-t-0">
                  <span className="font-mono text-sm text-lilac">{e.tag}</span>
                  <h4 className="mt-2 text-[26px] font-medium leading-tight">{e.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-1.5 font-mono text-sm uppercase tracking-[0.08em] text-soft">Skills</h3>
            {skills.map(([group, items]) => (
              <div key={group} className="mt-5">
                <h4 className="mb-2.5 font-mono text-sm tracking-wide text-soft">{group}</h4>
                <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            ))}
          </div>
          <a href="#projects" className="btn btn-amber self-end justify-self-start">Explore my work <Arrow className="w-6" /></a>
        </div>
      </div>
    </section>
  )
}