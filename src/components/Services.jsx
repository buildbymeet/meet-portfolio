import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { services } from '../data.js'

// background shot per service (real screens from the demo)
const bgs = ['./demo/shots/dashboard.png', './demo/shots/sales.png', './demo/shots/stock.png', './demo/shots/invoice.png']
const tags = [
  ['Inventory', 'Sales & Purchase', 'GST Billing', 'Ledgers'],
  ['React', 'Spring Boot', 'JWT & Roles', 'Dashboards'],
  ['Responsive', 'SEO', 'Fast Loading', 'Enquiry Forms'],
  ['Docker', 'PostgreSQL', 'Redis', 'Backups'],
]

// sticky stage: scrolling the tall section steps through each service
export default function Services() {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => setI(Math.min(services.length - 1, Math.floor(p * services.length * 0.999))))
  const s = services[i]

  return (
    <section id="expertise" ref={ref} style={{ height: `${services.length * 100 + 40}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#030706]">
        <AnimatePresence>
          <motion.div
            key={i} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 0.32, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-left-top blur-[6px]" style={{ backgroundImage: `url(${bgs[i]})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className="hero-grid absolute inset-0 opacity-60" />

        <p className="mono absolute left-6 top-28 text-[.78rem] tracking-[.2em] text-white/70 md:left-[4.5rem]">E/03 — MY EXPERTISE</p>

        <div className="relative flex h-full items-center px-6 md:px-[4.5rem]">
          <AnimatePresence mode="wait">
            <motion.article key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="max-w-2xl">
              <p className="mono text-sm tracking-[.2em] text-blade">EXPERTISE · {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</p>
              <h2 className="display mt-4 text-[clamp(2.4rem,5.2vw,5rem)] font-light leading-[1.02] text-white">{s.title}</h2>
              <p className="mt-6 text-[clamp(1rem,1.3vw,1.25rem)] font-light leading-[1.85] text-white/90">{s.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">{tags[i].map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-10 left-6 right-6 flex items-center gap-6 md:left-[4.5rem] md:right-[4.5rem]">
          <p className="mono text-sm text-white"><span>{String(i + 1).padStart(2, '0')}</span> <span className="text-white/45">/ {String(services.length).padStart(2, '0')}</span></p>
          <div className="h-px flex-1 bg-white/15"><motion.div className="h-px origin-left bg-blade" style={{ scaleX: scrollYProgress }} /></div>
          <p className="mono hidden text-xs tracking-[.2em] text-white/45 md:block">SCROLL</p>
        </div>
      </div>
    </section>
  )
}
