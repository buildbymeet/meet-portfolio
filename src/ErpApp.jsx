import { motion } from 'framer-motion'
import {
  ArrowLeft, ArrowUpRight, BadgeCheck, Barcode, Coins, Gem, Lock, Receipt, ShoppingCart, Store, Users, Wallet,
} from 'lucide-react'
import Cursor from './components/Cursor.jsx'
import { Glass, Reveal, SectionTitle } from './components/ui.jsx'
import { profile } from './data.js'

const features = [
  { icon: Coins, title: 'Daily metal rates', text: 'Set the gold and silver rate once a day. Every invoice picks it up automatically.' },
  { icon: Barcode, title: 'Barcode and HUID stock', text: 'Track every piece by barcode and HUID with gross, net and fine weight, purity and location.' },
  { icon: Receipt, title: 'GST sales invoices', text: 'Metal, labour, other material and hallmark charges, discount, GST, old metal and advance in one bill.' },
  { icon: ShoppingCart, title: 'Purchases and suppliers', text: 'Record purchases from suppliers and see stock update right away.' },
  { icon: Users, title: 'Customers and loyalty', text: 'PAN and GST are filled in automatically on invoices, with loyalty points per customer.' },
  { icon: Wallet, title: 'Payments and dues', text: 'Cash, card, online and cheque payments, balance due and reminder dates.' },
  { icon: Store, title: 'Shopify and Excel', text: 'Connects to a Shopify store so online and shop stock stay in step. Old sales come in from Excel, lists go out as CSV.' },
  { icon: Lock, title: 'Secure by design', text: 'JWT login, role-based access, transactional saves so stock is never double-sold.' },
]

const shots = [
  ['login', 'Sign in', 'Split-screen login with roles and a secure token.'],
  ['dashboard', 'Dashboard', "Welcome banner with today's gold and silver rate, sales and stock at a glance."],
  ['stock', 'Stock', 'Every piece with barcode, weights, purity, location and value.'],
  ['sales', 'Sales invoices', 'All bills in one list. Filter by date or customer, then export.'],
  ['invoice', 'Invoice detail', 'Item lines with rate, labour and hallmark.'],
  ['invoice-payments', 'Totals and dues', 'Discount, GST, advance, payments and balance.'],
  ['customers', 'Customers', 'PAN, GST and loyalty points.'],
]

const stack = ['Shopify', 'Java 17', 'Spring Boot 3', 'React 18', 'Tailwind CSS', 'PostgreSQL', 'Redis', 'Flyway', 'Docker']

function BrowserFrame({ src, alt }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/20 bg-[#1B0E0A] shadow-[4px_4px_0_rgba(246,241,234,.16)]">
      <div className="flex items-center gap-1.5 border-b border-white/20 bg-panel px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </div>
  )
}

export default function ErpApp() {
  return (
    <div>
      <Cursor />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full bg-ink px-5 py-3">
          <a href="./index.html" className="flex items-center gap-2 mono text-sm text-zinc-300 transition hover:text-[#FF5A14]"><ArrowLeft size={16} /> Portfolio</a>
          <span className="display hidden text-lg text-white sm:block">BuildByMeet</span>
          <a href={`mailto:${profile.email}`} className="pill solid !py-2 !px-4 !text-sm">Get a demo</a>
        </nav>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-36 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute inset-0"><div className="hero-grid absolute inset-0" /></div>
        <div className="relative mx-auto max-w-6xl text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mono mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#1B0E0A] px-4 py-2 text-sm text-zinc-300">
            <Gem size={14} className="text-[#FF5A14]" /> Software for jewellery shops
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}
            className="display text-4xl leading-[1.05] text-white md:text-6xl">
            Billing, stock and rates<br />for <span className="serif-i text-[#FF5A14]">jewellery shops.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400">
            Jay Jewellers Retail ERP: daily gold and silver rates, barcode stock, GST invoices, customers, purchases and payments, built around how a jeweller actually works.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#demo" className="pill solid">Watch the demo <ArrowUpRight size={18} /></a>
            <a href={`mailto:${profile.email}?subject=Jewellery%20ERP%20demo`} className="pill">Book a free walkthrough</a>
          </motion.div>
        </div>
      </section>

      {/* video */}
      <section id="demo" className="relative mx-auto max-w-5xl px-5 pb-28">
        <Reveal>
          <div className="rounded-2xl border border-white/20 bg-[#1B0E0A] p-2 shadow-[5px_5px_0_rgba(246,241,234,.16)]">
            <video className="w-full rounded-xl bg-panel" controls playsInline preload="metadata" poster="./demo/shots-v2/dashboard.png">
              <source src="./demo/jewellery-erp-demo-v2.webm" type="video/webm" />
              Your browser can't play this video.
            </video>
          </div>
          <p className="mt-4 text-center text-xs text-zinc-500">Walkthrough of the current design, recorded with sample data. All names and numbers shown are fictional.</p>
        </Reveal>
      </section>

      {/* stats */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 pb-28 md:grid-cols-4">
        {[['28', 'database tables'], ['11', 'ERP modules'], ['JWT', 'secured login'], ['1 day', 'rate setup, then automatic']].map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08}>
            <Glass className="p-6 text-center"><p className="display text-3xl text-[#FF5A14]">{n}</p><p className="mono mt-2 text-sm text-zinc-400">{l}</p></Glass>
          </Reveal>
        ))}
      </section>

      {/* features */}
      <section className="mx-auto max-w-6xl px-5 pb-28">
        <SectionTitle kanji="01" eyebrow="Features" title="Everything a shop needs" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 4) * 0.08}>
              <Glass className="h-full p-6">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-white/40 text-[#FF5A14] transition group-hover:bg-[#FF5A14] group-hover:text-ink"><Icon size={20} /></span>
                <h3 className="display mb-2 text-xl text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{text}</p>
              </Glass>
            </Reveal>
          ))}
        </div>
      </section>

      {/* screenshots */}
      <section className="mx-auto max-w-6xl px-5 pb-28">
        <SectionTitle kanji="02" eyebrow="Inside the app" title="Screens" />
        <div className="grid gap-10 md:grid-cols-2">
          {shots.map(([file, title, text], i) => (
            <Reveal key={file} delay={(i % 2) * 0.1}>
              <BrowserFrame src={`./demo/shots-v2/${file}.png`} alt={`${title} screen of the jewellery ERP`} />
              <h3 className="display mt-5 text-lg text-white">{title}</h3>
              <p className="text-sm text-zinc-400">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* tech */}
      <section className="mx-auto max-w-4xl px-5 pb-28 text-center">
        <Reveal>
          <p className="mono mb-4 flex items-center justify-center gap-2 text-sm text-[#FF5A14]"><BadgeCheck size={16} /> Built to last</p>
          <h2 className="display mb-8 text-2xl text-white md:text-4xl">Proven, boring technology</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {stack.map((t) => <li key={t} className="mono rounded-full border border-white/40 bg-[#1B0E0A] px-5 py-2 text-sm text-zinc-200">{t}</li>)}
          </ul>
        </Reveal>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden px-5 pb-10 pt-10">
        
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 className="display text-3xl leading-[1.1] text-white md:text-5xl">Want this for <span className="serif-i text-[#FF5A14]">your shop?</span></h2>
            <p className="mx-auto mt-6 max-w-xl text-zinc-400">I customise the ERP to your workflow and also build billing, inventory and web software for other kinds of business.</p>
            <a href={`mailto:${profile.email}?subject=Jewellery%20ERP%20enquiry`} className="pill solid mt-10 break-all">{profile.email}</a>
            <p className="mono mt-4 text-sm text-zinc-400"><a href={profile.phoneHref} className="hover:text-[#FF5A14]">{profile.phone}</a></p>
          </Reveal>
          <footer className="mt-24 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 mono text-xs text-zinc-500 md:flex-row">
            <span>© {new Date().getFullYear()} {profile.brand}</span>
            <a href="./index.html" className="text-[#FF5A14] hover:text-white">Back to portfolio</a>
            <span>{profile.name}</span>
          </footer>
        </div>
      </section>
    </div>
  )
}
