import { manifest, stats } from '../data.js'
import { CountUp, Reveal } from './ui.jsx'

export default function About() {
  return (
    <section id="about" className="glass-sec border-t border-white/10 px-6 py-24 md:px-[4.5rem] md:py-32">
      <Reveal><p className="mono text-sm tracking-[.2em] text-gold">A/02</p></Reveal>
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-6xl text-[clamp(1.6rem,4vw,3.6rem)] font-extralight leading-[1.15] text-white">{manifest}</p>
      </Reveal>
      <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-[#07110e]/80 p-6 py-10 backdrop-blur md:p-8">
            <p className="text-7xl font-extralight text-white md:text-8xl"><CountUp to={s.n} suffix={s.suffix} /></p>
            <p className="mt-4 max-w-[16rem] text-white/65">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
