import { useEffect, useState } from 'react'
import { sections } from './Nav.jsx'

// fixed viewport furniture: crosshairs, edge ticks and a side label that follows the section in view
export default function Hud() {
  const [label, setLabel] = useState('HOME')
  useEffect(() => {
    const els = sections.map(([h, , l]) => [document.querySelector(h), l]).filter(([e]) => e)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) setLabel(els.find(([e]) => e === en.target)[1])
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(([e]) => io.observe(e))
    return () => io.disconnect()
  }, [])
  return (
    <div aria-hidden className="pointer-events-none hidden md:block">
      <i className="plus" style={{ left: '26%', top: '17%' }} />
      <i className="plus" style={{ left: '63%', top: '24%' }} />
      <i className="plus" style={{ left: '12%', top: '62%' }} />
      <i className="plus" style={{ left: '78%', top: '68%' }} />
      <i className="plus" style={{ left: '49%', top: '87%' }} />
      <div className="ticks" />
      <div className="side-label">{label}</div>
    </div>
  )
}
