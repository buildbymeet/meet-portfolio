import { profile, socials } from '../data.js'
import { Reveal } from './ui.jsx'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 px-6 pb-8 pt-24 md:px-[4.5rem] md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(60,242,181,.22),transparent_60%)]" />
      <div className="relative">
        <Reveal><p className="mono text-sm tracking-[.2em] text-gold">C/07 — CONTACT</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="display mt-8 text-[clamp(3rem,10vw,10rem)] uppercase leading-[.9] text-white">
            Let's build<br /><span className="grad-text">something solid</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-14 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <a href={`mailto:${profile.email}`} className="display block break-all text-[clamp(1.4rem,3.4vw,3rem)] font-light text-white transition hover:text-blade">{profile.email}</a>
            <p className="mt-5 flex max-w-lg items-start gap-3 text-white/60">
              <i className="live-dot mt-2 shrink-0" />
              Open for new projects: ERP, billing, web apps and websites for any kind of business. Based in {profile.location}.
            </p>
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <a href={`mailto:${profile.email}`} className="pill solid">Start a project ↗</a>
            <div className="mono flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              {socials().filter(([l]) => l !== 'Email').map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="hover:text-white">{l} ↗</a>)}
            </div>
          </div>
        </Reveal>
        <footer className="mono mt-24 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs tracking-[.2em] text-white/40 md:flex-row">
          <span>©{new Date().getFullYear()} {profile.name}</span>
          <span className="text-blade">{profile.brand}</span>
          <span>Designed &amp; built in {profile.location.split(',')[0]}</span>
        </footer>
      </div>
    </section>
  )
}
