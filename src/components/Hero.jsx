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
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
      </div>


      <div>
        <motion.p {...fade(ready, 0.2)} className="mono flex flex-wrap items-center gap-x-8 gap-y-1 text-sm text-white/70">
          <span className="flex items-center gap-3"><i className="live-dot" /> Open to new projects</span>
          <span>{profile.location}</span>
        </motion.p>
        <motion.p {...fade(ready, 0.3)} className="mono mt-3 h-6 text-sm text-white/50">
          {role}<span className="caret text-blade">|</span>
        </motion.p>
      </div>

      <div className="my-10">
        <h1 className="display text-[clamp(2.8rem,15vw,7.5rem)] leading-[1.1] text-white md:text-[clamp(2.8rem,11vw,7.5rem)]">
          <Line delay={0.25} ready={ready}>Meet</Line>
          <Line delay={0.45} ready={ready} className="serif-i pl-[.04em] pb-[.12em] font-medium text-blade">Dodiya<span className="text-gold">.</span></Line>
        </h1>
      </div>

      <div className="grid items-end gap-8 md:grid-cols-[1fr_auto_24rem]">
        <motion.div {...fade(ready, 1.0)} className="mono flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {socials().map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="text-white/65 hover:text-white">{l}</a>)}
        </motion.div>
        <motion.button {...fade(ready, 1.1)} type="button" onClick={() => scrollTo('#about')} className="mono hidden text-sm text-white/80 hover:text-white md:block">
          <span className="inline-block animate-bounce">↓</span> Scroll down
        </motion.button>
        <motion.p {...fade(ready, 0.9)} className="text-lg leading-[1.6] text-white/85 md:order-last">
          Hi, I'm Meet, a software developer in India. I build billing, stock and attendance software for small businesses, mostly with Java, Spring Boot, React and Flutter.
        </motion.p>
      </div>
    </section>
  )
}
