import { education, experience } from '../data.js'
import { Reveal } from './ui.jsx'

const FROM = 2023
const TO = 2027
const pct = (y) => `${((y - FROM) / (TO - FROM)) * 100}%`

function Group({ n, title, items, track }) {
  return (
    <div className="mt-14">
      <Reveal><p><span className="tag">[{n}] {title}</span></p></Reveal>
      <ul className="mt-6 border-t border-white/20">
        {items.map((it) => (
          <Reveal key={it.place + it.role}>
            <li className="j-row" tabIndex={0}>
              <div className="grid gap-1 py-6 md:grid-cols-[7fr_3fr_2fr] md:items-baseline md:gap-6">
                <h4 className="j-title text-lg font-semibold md:text-xl">{it.role}</h4>
                <p className="text-white/55">{it.place}</p>
                <p className="mono flex items-center gap-2 text-sm text-blade md:justify-end">
                  {it.live && <i className="live-dot" aria-hidden />}{it.date}
                </p>
              </div>
              <p className="max-w-3xl pb-6 text-white/45">{it.text}</p>
              {track && it.s && <span className="j-track" aria-hidden><i style={{ left: pct(it.s), width: `${((it.e - it.s) / (TO - FROM)) * 100}%` }} /></span>}
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default function Timeline() {
  return (
    <section id="journey" className="glass-sec border-t border-white/10 px-6 py-24 md:px-[4.5rem] md:py-36">
      <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-6">
        <Reveal className="md:col-span-4"><p className="mono text-sm text-blade">06 / Journey</p></Reveal>
        <Reveal className="md:col-span-8"><h2 className="display text-[clamp(1.7rem,3.6vw,2.9rem)] leading-[1] text-white">How I got here</h2></Reveal>
      </div>

      <div className="relative mt-16">
        <div className="mono relative h-8 border-b border-white/20 text-xs text-white/50" aria-hidden>
          {[2023, 2024, 2025, 2026].map((y) => <span key={y} className="absolute bottom-1" style={{ left: pct(y) }}>{y}</span>)}
          {Array.from({ length: 49 }).map((_, i) => <i key={i} className={`absolute bottom-0 w-px bg-white/30 ${i % 12 === 0 ? 'h-3' : 'h-1.5'}`} style={{ left: `${(i / 48) * 100}%` }} />)}
        </div>
        <Group n="01" title="Experience" items={experience} track />
        {education.length > 0 && <Group n="02" title="Education" items={education} />}
      </div>
    </section>
  )
}
