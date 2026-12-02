import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const scrollTo = (target) => {
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: 0 })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

export function Reveal({ children, delay = 0, y = 36, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Section header: mono code ("W/04"), big extra-light title (kanji prop kept for the ERP page: now the code)
export function SectionTitle({ kanji, eyebrow, title }) {
  return (
    <div className="mb-14 grid gap-y-5 md:mb-20 md:grid-cols-12 md:gap-x-6">
      <Reveal className="md:col-span-4">
        <p className="mono text-sm tracking-[.2em] text-blade">{kanji}</p>
        <p className="mono mt-2 text-xs tracking-[.2em] text-white/45 uppercase">{eyebrow}</p>
      </Reveal>
      <Reveal className="md:col-span-8">
        <h2 className="display text-[clamp(2.5rem,7vw,6.5rem)] leading-[.95] text-white">{title}</h2>
      </Reveal>
    </div>
  )
}

// bordered glass card with a mint spotlight that follows the mouse
export function Glass({ children, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={move} className={`px-box group transition-colors duration-500 hover:border-blade/50 ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--x,50%) var(--y,50%), rgba(60,242,181,.16), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      if (reduce) return setV(to)
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1600)
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return (
    <span ref={ref}>
      {v}
      <span className="grad-text">{suffix}</span>
    </span>
  )
}
