import { profile, socials } from '../data.js'
import { Reveal } from './ui.jsx'

export default function Contact() {
  const others = socials().filter(([l]) => l !== 'Email')
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 px-6 pb-8 pt-24 md:px-[4.5rem] md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(255,90,20,.14),transparent_60%)]" />
      <div className="relative">
        <Reveal><p className="mono text-sm text-gold">07 / Contact</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="display mt-8 text-[clamp(3rem,9vw,7.5rem)] leading-[.95] text-white">
            Got a project<br />in mind? <span className="serif-i text-blade">Let's talk.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-14 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div className="space-y-4">
            <a href={`mailto:${profile.email}`} className="display normal-case block break-all text-[clamp(1.05rem,2vw,1.6rem)] text-white transition hover:text-blade">{profile.email}</a>
            <a href={profile.phoneHref} className="display block text-[clamp(1.05rem,2vw,1.6rem)] text-white transition hover:text-blade">{profile.phone}</a>
            <p className="flex max-w-lg items-start gap-3 pt-2 text-white/60">
              <i className="live-dot mt-2 shrink-0" />
              Taking on new work: billing, ERP, attendance, web and mobile apps. Based in {profile.location}.
            </p>
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <div className="flex flex-wrap gap-3">
              <a href={profile.phoneHref} className="pill solid">Call me</a>
              <a href={`mailto:${profile.email}`} className="pill">Send an email ↗</a>
            </div>
            <div className="mono flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              {others.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="hover:text-white">{l} ↗</a>)}
            </div>
          </div>
        </Reveal>
        <footer className="mono mt-24 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href={profile.website} className="text-blade hover:text-white">{profile.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>
          <span>Made by hand in {profile.location}</span>
        </footer>
      </div>
    </section>
  )
}
