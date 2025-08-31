import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, LineChart, BarChart3, CandlestickChart, Youtube, Instagram, Linkedin, Twitter, Send, Link2, Mail, Phone, Trophy, ShieldCheck, Sparkles, PlayCircle, Star, Globe } from "lucide-react";

/**
 * Ritesh – Professional Trader
 * Single‑file React landing page
 * Styling: TailwindCSS
 * Animations: Framer Motion
 * Icons: lucide-react
 *
 * How to use:
 * 1) Replace social/profile links in the CONFIG object below.
 * 2) Replace placeholders like href: "#" for trading apps with actual URLs.
 * 3) Deploy as a standalone React component or in your framework of choice.
 */

const CONFIG = {
  name: "Ritesh",
  tag: "Professional Trader • Equity | F&O | Crypto",
  bio: `I’m Ritesh, a full‑time trader from India with a data‑driven approach to markets. \n
I specialise in price action, momentum and risk‑managed positional trades. \n
Over the years I’ve refined a rules‑based framework blending technical structure with market internals, option flow and macro context. \n
I share insights, trade reviews and market prep across my socials. Risk first, returns next.`,
  highlights: [
    { icon: <ShieldCheck className="h-5 w-5" />, label: "Risk‑First Approach" },
    { icon: <Trophy className="h-5 w-5" />, label: "Rule‑Based Systems" },
    { icon: <Sparkles className="h-5 w-5" />, label: "Clean Market Prep" },
  ],
  socials: [
    { name: "X (Twitter)", icon: <Twitter className="h-5 w-5" />, href: "https://x.com/your_handle" },
    { name: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "https://instagram.com/your_handle" },
    { name: "LinkedIn", icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com/in/your_profile" },
    { name: "YouTube", icon: <Youtube className="h-5 w-5" />, href: "https://youtube.com/@your_channel" },
    { name: "Telegram", icon: <Send className="h-5 w-5" />, href: "https://t.me/your_channel" },
    { name: "Website", icon: <Globe className="h-5 w-5" />, href: "https://yourdomain.com" },
  ],
  contact: {
    email: "ritesh.trades@example.com",
    phone: "+91-98765-43210",
  },
};

const INDIAN_APPS = [
  { name: "Zerodha Kite", note: "Discount Broker", href: "#" },
  { name: "Upstox", note: "Trading & Demat", href: "#" },
  { name: "Groww", note: "Stocks • MF • F&O", href: "#" },
  { name: "Angel One", note: "App + Web", href: "#" },
  { name: "Dhan", note: "Options • Webhooks", href: "#" },
  { name: "ICICI Direct", note: "Full‑Service", href: "#" },
  { name: "HDFC Securities", note: "Full‑Service", href: "#" },
  { name: "Kotak Securities", note: "Neo • Trade API", href: "#" },
  { name: "Sharekhan", note: "Classic Platform", href: "#" },
  { name: "5paisa", note: "Low Brokerage", href: "#" },
  { name: "Motilal Oswal", note: "Research‑Driven", href: "#" },
  { name: "Paytm Money", note: "Investing • F&O", href: "#" },
];

const STAT_CARDS = [
  { title: "Avg. Risk per Trade", value: "0.8%", icon: <ShieldCheck className="h-5 w-5" /> },
  { title: "W/L Consistency", value: "~57%", icon: <BarChart3 className="h-5 w-5" /> },
  { title: "RR (Median)", value: "1 : 1.8", icon: <LineChart className="h-5 w-5" /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/90 backdrop-blur">
      {children}
    </span>
  );
}

function PillButton({ href = "#", children }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20 hover:shadow-lg hover:shadow-white/10"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">{title}</h2>
            {subtitle && (
              <p className="mt-2 text-sm text-white/70 leading-relaxed max-w-2xl">{subtitle}</p>
            )}
          </div>
          <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-white/20 via-white/0 to-white/0" />
        </div>
        {children}
      </motion.div>
    </section>
  );
}

function GlassCard({ children }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5 backdrop-blur shadow-lg shadow-black/20">
      {children}
    </div>
  );
}

function AppChip({ name }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/90">
      <div className="grid place-items-center h-8 w-8 rounded-xl bg-white/10"><CandlestickChart className="h-4 w-4" /></div>
      <span className="text-sm font-medium">{name}</span>
    </div>
  );
}

export default function RiteshTraderPortfolio() {
  return (
    <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(99,102,241,0.25),transparent),radial-gradient(1000px_600px_at_10%_20%,rgba(168,85,247,0.25),transparent)] bg-neutral-950 text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 mx-auto max-w-7xl px-6 backdrop-blur">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10">
              <LineChart className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-widest text-white/60">Trader</div>
              <div className="font-semibold">{CONFIG.name}</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm">
            {[
              { id: "about", label: "About" },
              { id: "platforms", label: "Platforms" },
              { id: "stats", label: "Stats" },
              { id: "content", label: "Content" },
              { id: "contact", label: "Contact" },
            ].map((l) => (
              <a key={l.id} href={`#${l.id}`} className="rounded-full px-3 py-2 text-white/80 hover:text-white hover:bg-white/10">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <PillButton href="#contact">Work with me</PillButton>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_300px_at_50%_-10%,rgba(255,255,255,0.08),transparent)]" />
        <div className="mx-auto max-w-7xl px-6 pt-12 sm:pt-20">
          <motion.div variants={stagger} initial="hidden" animate="show" className="grid items-center gap-10 sm:grid-cols-2">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80">
                <Sparkles className="h-4 w-4" />
                Portfolio of a Professional Trader
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-semibold leading-tight">
                {CONFIG.name} <span className="text-white/60">—</span> refining edges, managing risk
              </h1>
              <p className="mt-4 text-white/70 max-w-xl">
                {CONFIG.tag}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {CONFIG.highlights.map((h, i) => (
                  <Badge key={i}>{h.icon}<span>{h.label}</span></Badge>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PillButton href="#about">Explore Profile</PillButton>
                <a href="#content" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
                  <PlayCircle className="h-5 w-5" /> Watch breakdowns
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {CONFIG.socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/15 hover:text-white">
                    <span className="opacity-90 group-hover:opacity-100">{s.icon}</span>
                    <span>{s.name}</span>
                    <Link2 className="h-4 w-4 opacity-50 group-hover:opacity-80" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right hero visual */}
            <motion.div variants={fadeUp} className="relative">
              <div className="absolute -inset-6 -z-10 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-fuchsia-500/20 blur-3xl" />
              <GlassCard>
                <div className="rounded-2xl bg-neutral-900 p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-white/70">Live Dashboard (demo)</div>
                    <Star className="h-4 w-4 text-white/60" />
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-4">
                    {STAT_CARDS.map((c, i) => (
                      <div key={i} className="rounded-xl bg-white/5 p-4">
                        <div className="flex items-center gap-2 text-white/70 text-xs">{c.icon}<span>{c.title}</span></div>
                        <div className="mt-2 text-xl font-semibold">{c.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-2 text-xs text-white/60">
                    {["NIFTY", "BANKNIFTY", "FINNIFTY", "CRUDEOIL", "BTC", "ETH"].map((t) => (
                      <div key={t} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center">{t}</div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* ABOUT */}
      <Section id="about" title="About Ritesh" subtitle="Professional trader focused on disciplined execution, risk management and process‑driven growth.">
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard>
            <p className="whitespace-pre-wrap leading-relaxed text-white/80">
              {CONFIG.bio}
            </p>
          </GlassCard>
          <div className="grid gap-6 lg:col-span-2">
            <GlassCard>
              <div className="flex flex-wrap items-center gap-3">
                <Badge><LineChart className="h-4 w-4" /> Price Action</Badge>
                <Badge><BarChart3 className="h-4 w-4" /> Market Internals</Badge>
                <Badge><CandlestickChart className="h-4 w-4" /> Options Structure</Badge>
                <Badge><ShieldCheck className="h-4 w-4" /> Risk Controls</Badge>
              </div>
              <p className="mt-4 text-sm text-white/70">Core playbooks: ORB & pullback continuation, failed breakout reversals, IV crush post‑event and trend alignment across timeframes.</p>
            </GlassCard>
            <GlassCard>
              <div className="flex flex-wrap gap-4">
                <div className="min-w-[220px] flex-1">
                  <div className="text-sm text-white/60">Email</div>
                  <a href={`mailto:${CONFIG.contact.email}`} className="flex items-center gap-2 text-white hover:underline"><Mail className="h-4 w-4" /> {CONFIG.contact.email}</a>
                </div>
                <div className="min-w-[220px] flex-1">
                  <div className="text-sm text-white/60">Phone</div>
                  <a href={`tel:${CONFIG.contact.phone}`} className="flex items-center gap-2 text-white hover:underline"><Phone className="h-4 w-4" /> {CONFIG.contact.phone}</a>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section id="platforms" title="Trading Platforms (India)" subtitle="Brokers & apps I use or review regularly. Replace links with your referral or official pages.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDIAN_APPS.map((app) => (
            <motion.a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              whileHover={{ y: -3, scale: 1.01 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-shadow hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30">
                    <CandlestickChart className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">{app.name}</div>
                    <div className="text-xs text-white/60">{app.note}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* STATS */}
      <Section id="stats" title="Process & Performance" subtitle="Sample metrics to illustrate risk discipline. Replace with your actual verified stats before publishing.">
        <div className="grid gap-6 lg:grid-cols-3">
          {STAT_CARDS.map((c, i) => (
            <GlassCard key={i}>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">{c.icon}</div>
                <div>
                  <div className="text-sm text-white/60">{c.title}</div>
                  <div className="text-2xl font-semibold">{c.value}</div>
                </div>
              </div>
            </GlassCard>
          ))}
          <GlassCard>
            <div className="text-sm text-white/70">Playbooks</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
              <li>ORB + Opening Drive • 15m context</li>
              <li>Trend pullback continuation • VWAP bands</li>
              <li>Failed breakout reversal • Liquidity sweep</li>
              <li>Event IV crush • Option structures</li>
            </ul>
          </GlassCard>
          <GlassCard>
            <div className="text-sm text-white/70">Risk Rules</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
              <li>Daily max loss hard stop</li>
              <li>No revenge trading; 2 strike pause rule</li>
              <li>Size by volatility; scale‑in only on confirmation</li>
              <li>Always set stops; trail into strength</li>
            </ul>
          </GlassCard>
        </div>
      </Section>

      {/* CONTENT */}
      <Section id="content" title="Content & Socials" subtitle="Trade breakdowns, weekly prep and educational shorts.">
        <div className="grid gap-6 lg:grid-cols-3">
          {CONFIG.socials.map((s, i) => (
            <GlassCard key={i}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">{s.icon}</div>
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-white/60">Latest posts • Reels • Lives</div>
                  </div>
                </div>
                <a href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs hover:bg-white/20">Visit</a>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Work with Ritesh" subtitle="Collaborations, mentorship requests, brand partnerships and prop‑desk opportunities.">
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm text-white/60">Full Name</label>
                  <input className="mt-1 w-full rounded-2xl border border-white/15 bg-neutral-900/60 p-3 text-sm outline-none ring-0 focus:border-white/30" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm text-white/60">Email</label>
                  <input type="email" className="mt-1 w-full rounded-2xl border border-white/15 bg-neutral-900/60 p-3 text-sm outline-none focus:border-white/30" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/60">Project / Message</label>
                <textarea rows={5} className="mt-1 w-full rounded-2xl border border-white/15 bg-neutral-900/60 p-3 text-sm outline-none focus:border-white/30" placeholder="Tell me about your requirement…" />
              </div>
              <button className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-5 py-2 text-sm font-medium hover:bg-white/20">
                Send Inquiry <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-white/60">Or email directly: <a className="underline" href={`mailto:${CONFIG.contact.email}`}>{CONFIG.contact.email}</a></p>
            </form>
          </GlassCard>

          <div className="grid gap-6">
            <GlassCard>
              <div className="text-sm text-white/70">Quick Links</div>
              <div className="mt-3 flex flex-wrap gap-3">
                <PillButton href="#platforms">Broker Links</PillButton>
                <PillButton href="#content">Latest Content</PillButton>
                <PillButton href="#about">Process & Bio</PillButton>
              </div>
            </GlassCard>
            <GlassCard>
              <div className="text-sm text-white/70">Featured Platforms</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {INDIAN_APPS.slice(0,4).map((a) => (
                  <AppChip key={a.name} name={a.name} />
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-white/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              © {new Date().getFullYear()} {CONFIG.name}. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {CONFIG.socials.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/15">
                  {s.icon}
                  <span className="hidden sm:inline">{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
