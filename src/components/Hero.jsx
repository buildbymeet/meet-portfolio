import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile, socials } from '../data.js'
import { scrollTo } from './ui.jsx'

function useTypewriter(words, active) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    if (!active) return
    const word = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1400)
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDel(false); setI(i + 1) }
      }
    }, del ? 35 : 75)
    return () => clearTimeout(t)
  }, [text, del, i, words, active])
  return text
}

const Line = ({ children, delay, ready, className = '' }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${className}`} initial={{ y: '110%' }} animate={{ y: ready ? 0 : '110%' }} transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.span>
  </span>
)

const fade = (ready, delay) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 14 }, transition: { delay, duration: 0.8 } })

export default function Hero({ ready }) {
  const role = useTypewriter(profile.roles, ready)

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-8 pt-28 md:px-[4.5rem] md:pt-[8.5rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="aurora -left-[8%] top-[8%] h-[42vw] w-[42vw] bg-emerald-500" style={{ animation: 'drift1 20s ease-in-out infinite' }} />
        <div className="aurora -right-[6%] top-[28%] h-[34vw] w-[34vw] bg-amber-400" style={{ animation: 'drift2 24s ease-in-out infinite', opacity: 0.16 }} />
        <div className="absolute right-[-12%] top-[18%] hidden md:block">
          <div className="orbit h-[46rem] w-[46rem] rounded-full border border-white/[0.08]"><span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-blade shadow-[0_0_22px_#3cf2b5]" /></div>
          <div className="orbit-rev absolute inset-16 rounded-full border border-dashed border-white/[0.09]"><span className="absolute -bottom-1.5 left-1/2 h-3 w-3 rounded-full bg-gold shadow-[0_0_22px_#ffc861]" /></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
      </div>


      {/* build-log card, desktop only */}
      <div className="absolute right-[4.5rem] top-[30%] hidden w-[22rem] xl:block"><motion.div {...fade(ready, 1.2)} className="px-box p-5">
        <p className="mono mb-3 flex items-center justify-between text-[.7rem] tracking-[.2em] text-white/50"><span>BUILD / ERP-CORE</span><span className="flex items-center gap-2 text-blade"><i className="live-dot" /> LIVE</span></p>
        <div className="mono space-y-1.5 text-xs leading-relaxed text-zinc-300">
          <p><span className="text-gold">GET</span> /api/sales/today <span className="text-blade">200</span> 18ms</p>
          <p><span className="text-gold">POST</span> /api/invoices <span className="text-blade">201</span> 42ms</p>
          <p><span className="text-gold">GET</span> /api/stock?metal=gold <span className="text-blade">200</span> 11ms</p>
          <p className="text-white/40">flyway: schema up to date (28 tables)</p>
          <p className="text-white/40">redis: rates cached</p>
        </div>
      </motion.div></div>

      <div>
        <motion.p {...fade(ready, 0.2)} className="mono flex flex-wrap items-center gap-x-10 gap-y-1 text-sm tracking-[.12em] text-white/70">
          <span className="flex items-center gap-3"><i className="live-dot" /> // AVAILABLE FOR NEW PROJECTS</span>
          <span>{new Date().getFullYear()}</span>
        </motion.p>
        <motion.p {...fade(ready, 0.3)} className="mono mt-3 h-6 text-sm tracking-[.12em] text-white/50">
          {role}<span className="caret text-blade">|</span>
        </motion.p>
      </div>

      <div className="my-10">
        <h1 className="display text-[clamp(4.2rem,22vw,15rem)] md:text-[clamp(4.2rem,17vw,15rem)] uppercase leading-[.84] text-white">
          <Line delay={0.25} ready={ready}>{profile.first}</Line>
          <Line delay={0.45} ready={ready} className="grad-text pl-[.06em]">{profile.last}</Line>
        </h1>
      </div>

      <div className="grid items-end gap-8 md:grid-cols-[1fr_auto_24rem]">
        <motion.div {...fade(ready, 1.0)} className="mono flex flex-wrap gap-x-6 gap-y-1 text-sm tracking-[.08em]">
          {socials().map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="text-white/65 hover:text-white">{l}</a>)}
        </motion.div>
        <motion.button {...fade(ready, 1.1)} type="button" onClick={() => scrollTo('#about')} className="mono hidden text-sm tracking-[.08em] text-white/80 hover:text-white md:block">
          <span className="inline-block animate-bounce">↓</span> Scroll to explore
        </motion.button>
        <motion.p {...fade(ready, 0.9)} className="text-lg font-light leading-[1.6] text-white/90 md:order-last">
          I'm {profile.name}. I design and build ERP, billing systems and web apps that small and mid-size businesses run on every day.
        </motion.p>
      </div>
    </section>
  )
}
