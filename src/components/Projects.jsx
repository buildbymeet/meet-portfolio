import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data.js'
import { Reveal } from './ui.jsx'

export default function Projects() {
  const [a, setA] = useState(0)
  const p = projects[a]
  return (
    <section id="work" className="relative border-t border-white/10 px-6 py-24 md:px-[4.5rem] md:py-36">
      <Reveal><p className="mono text-sm tracking-[.2em] text-gold">W/05 — SELECTED WORKS</p></Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <ul>
          {projects.map((x, i) => (
            <li key={x.no} className="border-b border-white/15">
              <button
                type="button" onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)}
                aria-pressed={a === i}
                className={`group flex w-full items-baseline gap-5 py-5 text-left transition-all duration-300 ${a === i ? 'translate-x-3 text-white' : 'text-white/25 hover:text-white/60'}`}
              >
                <span className="mono text-sm tracking-[.15em] text-blade">{x.no}</span>
                <span className="display text-[clamp(2.2rem,5.4vw,5rem)] font-light uppercase leading-none">{x.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div>
          <div className="px-box relative aspect-[1280/800] bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={p.image} src={p.image} alt={`${p.title} preview`} loading="lazy"
                initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.08 }} animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 h-full w-full object-cover object-left-top"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={a} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <p className="mono text-sm tracking-[.2em] text-blade">{p.category}</p>
            <p className="mt-4 text-lg font-light leading-relaxed text-white/80">{p.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={p.demo || p.link} className="pill solid">{p.demo ? 'Watch demo' : 'View project'} ↗</a>
            {p.demo && p.link && p.link !== '#' && <a href={p.link} target="_blank" rel="noreferrer" className="pill">GitHub ↗</a>}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
