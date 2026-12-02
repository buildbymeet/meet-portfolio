import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LINE = 'Building reliable software for real businesses'

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let v = 0
    const t = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 6))
      setN(v)
      if (v >= 100) {
        clearInterval(t)
        setTimeout(() => { setGone(true); onDone() }, 500)
      }
    }, 50)
    return () => clearInterval(t)
  }, [onDone])

  const typed = LINE.slice(0, Math.floor((n / 100) * LINE.length))

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div className="fixed inset-0 z-[80] overflow-hidden bg-black" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
          {/* blueprint lines that draw themselves */}
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="ld" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="1480" y2="0">
                <stop offset="0" stopColor="#3cf2b5" stopOpacity="0" />
                <stop offset=".25" stopColor="#3cf2b5" stopOpacity=".8" />
                <stop offset=".75" stopColor="#ffc861" stopOpacity=".8" />
                <stop offset="1" stopColor="#ffc861" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[300, 450, 600].map((y, i) => (
              <motion.line key={y} x1="120" x2="1480" y1={y} y2={y} stroke="url(#ld)" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: i * 0.15 }} />
            ))}
            <motion.circle cx="800" cy="450" r="230" fill="none" stroke="#fff" strokeOpacity=".28" strokeDasharray="4 10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }} />
            <motion.circle cx="800" cy="450" r="120" fill="none" stroke="#3cf2b5" strokeOpacity=".5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2 }} />
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.line key={i} x1={300 + i * 60} y1="800" x2={420 + i * 60} y2="680" stroke="#fff" strokeOpacity=".22" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 + i * 0.05 }} />
            ))}
          </svg>
          <p className="mono absolute left-6 top-6 text-[.7rem] tracking-[.4em] text-white/55 md:left-[4.5rem] md:top-9">MEET DODIYA / BUILDBYMEET</p>
          <p className="mono absolute right-6 top-6 text-[.7rem] tracking-[.3em] text-blade md:right-[4.5rem] md:top-9">{String(n).padStart(3, '0')}%</p>
          <p className="mono absolute inset-x-6 bottom-[14%] h-5 text-center text-sm tracking-[.04em] text-white/90">
            {typed}<span className="caret text-blade">_</span>
          </p>
          <div className="absolute inset-x-6 bottom-[10%] h-px bg-white/10 md:inset-x-[4.5rem]">
            <div className="h-px bg-blade shadow-[0_0_12px_#3cf2b5]" style={{ width: `${n}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
