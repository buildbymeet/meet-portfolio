import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, socials } from '../data.js'
import { scrollTo } from './ui.jsx'

export const sections = [
  ['#top', 'Home', 'HOME'],
  ['#about', 'About', 'ABOUT'],
  ['#expertise', 'What I do', 'WHAT I DO'],
  ['#arsenal', 'Stack', 'STACK'],
  ['#work', 'Works', 'WORKS'],
  ['#journey', 'Journey', 'JOURNEY'],
  ['#contact', 'Contact', 'CONTACT'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const go = (e, h) => { e.preventDefault(); setOpen(false); setTimeout(() => scrollTo(h === '#top' ? 0 : h), open ? 350 : 0) }

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[46] flex items-center justify-between px-6 py-6 md:px-[4.5rem] md:py-9">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-ink/80 to-transparent" />
        <a href="#top" onClick={(e) => go(e, '#top')} className="display flex items-center gap-2 text-[1.7rem] font-semibold tracking-tight text-white" aria-label="Meet Dodiya, home">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-blade/70 font-mono text-[.7rem] text-blade">{'</>'}</span> MEET
        </a>
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-10 md:flex" aria-label="Primary">
          {[['#work', 'Works'], ['#expertise', 'What I do'], ['#journey', 'Journey']].map(([h, l]) => (
            <a key={h} href={h} onClick={(e) => go(e, h)} className="nav-link">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-5 md:gap-7">
          <span className="hidden md:block"><a href="#contact" onClick={(e) => go(e, '#contact')} className="pill">Contact / Hire me</a></span>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mono text-sm text-white">
            {open ? 'Close ✕' : 'Menu'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[45] overflow-y-auto bg-ink/95 p-6 pt-28 backdrop-blur-xl md:px-12"
          >
            <div className="mx-auto grid min-h-full max-w-[90rem] items-center gap-12 md:grid-cols-[1.1fr_1fr]">
              <div>
                <ul className="flex flex-col gap-1 text-5xl md:text-7xl">
                  {sections.map(([h, l], i) => (
                    <motion.li key={h} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                      <a href={h} onClick={(e) => go(e, h)} className="group flex items-baseline gap-4">
                        <span className="mono text-base text-blade md:text-xl">/ {String(i + 1).padStart(2, '0')}</span>
                        <span className="display font-medium transition-transform duration-300 group-hover:translate-x-4 group-hover:text-white">{l}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-12 grid gap-2 text-xl md:text-2xl">
                  <a href={`mailto:${profile.email}`} className="w-fit break-all hover:text-blade">{profile.email}</a>
                  <a href={profile.phoneHref} className="w-fit hover:text-blade">{profile.phone}</a>
                  <span className="text-white/60">{profile.location}</span>
                </div>
                <div className="mono mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base text-white/60">
                  {socials().map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="hover:text-white">{l} ↗</a>)}
                </div>
                <p className="mono mt-10 text-sm text-white/35">©{new Date().getFullYear()} {profile.name} / {profile.brand}</p>
              </div>
              <div className="px-box relative hidden aspect-[900/1100] max-h-[70vh] justify-self-center bg-panel md:block">
                <img src="./demo/shots-v2/dashboard.png" alt="" className="h-full w-full object-cover object-left-top opacity-80" />
                <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-5 pt-16 text-xl leading-tight text-white">Jay Jewellers ERP, one of my live projects</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
