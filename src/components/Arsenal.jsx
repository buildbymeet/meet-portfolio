import { skillGroups, stackRow1, stackRow2 } from '../data.js'
import { Reveal, SectionTitle } from './ui.jsx'

function Row({ items, cls }) {
  const list = [...items, ...items]
  return (
    <div className="marquee-wrap overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className={`flex w-max gap-4 ${cls}`}>
        {list.map(([label, slug], i) => (
          <div key={i} className="mono flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-sm tracking-wide text-zinc-100 transition hover:border-blade hover:text-blade">
            <img src={`https://cdn.simpleicons.org/${slug}/ffffff`} alt="" width="20" height="20" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} className="h-5 w-5" />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Arsenal() {
  return (
    <section id="arsenal" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[90rem] px-6 md:px-[4.5rem]"><SectionTitle kanji="04 / Stack" eyebrow="What I work with" title="The tools I use" /></div>
      <Row items={stackRow1} cls="marquee-l" />
      <Row items={stackRow2} cls="marquee-r" />

      <div className="mx-auto mt-20 grid max-w-[90rem] gap-12 px-6 md:grid-cols-2 lg:grid-cols-4 md:px-[4.5rem]">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.08}>
            <p className="mb-5"><span className="tag">[{String(i + 1).padStart(2, '0')}] {g.title}</span></p>
            <ul className="border-t border-white/20">
              {g.items.map((it) => (
                <li key={it} className="border-b border-white/10 py-3 text-lg text-white/80 transition hover:translate-x-2 hover:text-blade">{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
