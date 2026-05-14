import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ChevronRight, TrendingUp, Zap, Target, BarChart2, Trophy,
  Users, ArrowUp, ArrowDown, Star, Check, Plus, Minus,
  Shield, Clock, RefreshCw, Activity, AlertTriangle, Shuffle
} from 'lucide-react'
import Navigation from '../components/layout/Navigation'
import Logo from '../components/ui/Logo'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { TESTIMONIALS, PRICING_PLANS, FAQ_ITEMS } from '../data/mock'

/* ─── Animation helpers ────────────────────────────────────── */
function FadeUp({ children, delay = 0, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Club color badges ─────────────────────────────────────── */
const CLUB_COLORS = {
  LIV: '#C8102E', ARS: '#EF0107', MCI: '#6CABDD', CHE: '#034694',
  AVL: '#95BFE5', TOT: '#132257', BRE: '#E30613', BHA: '#0057B8',
  NEW: '#241F20', FUL: '#CC0000', EVE: '#003399', WOL: '#FDB913',
}

function ClubBadge({ club, size = 'sm' }) {
  const color = CLUB_COLORS[club] || '#9FB0C0'
  return (
    <span
      className={`inline-flex items-center justify-center font-bold rounded shrink-0 ${size === 'sm' ? 'text-[9px] w-7 h-5' : 'text-[10px] w-8 h-6'}`}
      style={{ backgroundColor: color + '28', color: color, border: `1px solid ${color}40` }}
    >
      {club}
    </span>
  )
}

/* ─── Mini dashboard preview ────────────────────────────────── */
function DashboardMockup() {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 rounded-2xl blur-3xl opacity-20" style={{ background: 'radial-gradient(ellipse at 50% 60%, #00C896 0%, transparent 70%)' }} />

      {/* Browser chrome */}
      <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-edge-card border-b border-white/6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C941]" />
          <div className="flex-1 mx-4">
            <div className="bg-white/5 border border-white/8 rounded-md px-3 py-1 text-xs text-edge-muted text-center max-w-xs mx-auto">
              app.ipfpledge.com/dashboard
            </div>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="bg-edge-dark p-0 flex" style={{ height: 340 }}>
          {/* Mini sidebar */}
          <div className="w-12 bg-edge-surface border-r border-white/6 flex flex-col items-center py-4 gap-4">
            {[BarChart2, TrendingUp, Shuffle, Target, Trophy].map((Icon, i) => (
              <div key={i} className={`p-2 rounded-lg ${i === 0 ? 'bg-edge-green/10 text-edge-green' : 'text-edge-muted/50'}`}>
                <Icon size={14} />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 overflow-hidden">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-edge-green animate-pulse-dot" />
                <span className="text-xs font-semibold text-white">GW36 Live</span>
                <span className="text-xs text-edge-muted">· 18 fixtures remaining</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="green" className="text-[10px]">74 pts</Badge>
                <Badge variant="muted" className="text-[10px]">Rank 42,847</Badge>
              </div>
            </div>

            {/* Widgets row */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {/* Live pts */}
              <div className="card p-3">
                <div className="text-[10px] text-edge-muted mb-1">Live Points</div>
                <div className="text-2xl font-bold text-white tabular-nums">74</div>
                <div className="text-[10px] text-edge-green mt-0.5">+27 vs avg</div>
              </div>
              {/* Rank */}
              <div className="card p-3">
                <div className="text-[10px] text-edge-muted mb-1">Overall Rank</div>
                <div className="text-xl font-bold text-white tabular-nums">42,847</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <ArrowUp size={10} className="text-edge-success" />
                  <span className="text-[10px] text-edge-success">↑ 113K</span>
                </div>
              </div>
              {/* Captain */}
              <div className="card p-3">
                <div className="text-[10px] text-edge-muted mb-1">Captain</div>
                <div className="flex items-center gap-1.5">
                  <ClubBadge club="LIV" size="sm" />
                  <span className="text-sm font-semibold text-white">Salah</span>
                </div>
                <div className="text-[10px] text-edge-green mt-0.5">18 pts (×2)</div>
              </div>
            </div>

            {/* Players strip */}
            <div className="space-y-1.5">
              {[
                { name: 'Salah',   club: 'LIV', pts: 18, pos: 'MID', isCap: true },
                { name: 'Palmer',  club: 'CHE', pts: 12, pos: 'MID' },
                { name: 'Mbeumo',  club: 'BRE', pts: 9,  pos: 'MID' },
                { name: 'A-Arnold',club: 'LIV', pts: 9,  pos: 'DEF' },
              ].map((p) => (
                <div key={p.name} className="flex items-center justify-between bg-edge-surface/60 rounded-lg px-3 py-1.5">
                  <div className="flex items-center gap-2">
                    <ClubBadge club={p.club} size="sm" />
                    <span className="text-xs font-medium text-white">{p.name}</span>
                    {p.isCap && <span className="text-[9px] font-bold text-edge-dark bg-edge-green rounded-sm px-1">C</span>}
                    <span className="text-[10px] text-edge-muted">{p.pos}</span>
                  </div>
                  <span className="text-xs font-semibold text-white tabular-nums">{p.pts}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div className="w-40 border-l border-white/6 p-3 space-y-3 hidden lg:block">
            <div>
              <div className="text-[10px] font-semibold text-edge-muted uppercase tracking-wide mb-2">AI Insight</div>
              <div className="bg-edge-green/8 border border-edge-green/15 rounded-lg p-2.5">
                <div className="text-[10px] font-semibold text-edge-green mb-1">Captain Pick</div>
                <div className="text-[10px] text-edge-muted leading-relaxed">Salah optimal vs Wolves. 13.2 xPts. 91% confidence.</div>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-semibold text-edge-muted uppercase tracking-wide mb-2">Price Moves</div>
              <div className="space-y-1.5">
                {[
                  { name: 'Isak',  dir: 'up'  },
                  { name: 'Vardy', dir: 'down' },
                ].map((p) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <span className="text-[10px] text-white">{p.name}</span>
                    <span className={`text-[10px] font-semibold ${p.dir === 'up' ? 'text-edge-success' : 'text-edge-danger'}`}>
                      {p.dir === 'up' ? '▲' : '▼'} 0.1
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-8 top-1/3 hidden lg:block"
      >
        <div className="glass rounded-xl p-3 shadow-card">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-edge-success/15 flex items-center justify-center">
              <TrendingUp size={14} className="text-edge-success" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">+113K rank</div>
              <div className="text-[10px] text-edge-muted">this gameweek</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -right-8 top-1/4 hidden lg:block"
      >
        <div className="glass rounded-xl p-3 shadow-card">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-edge-green/15 flex items-center justify-center">
              <Target size={14} className="text-edge-green" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">91% accuracy</div>
              <div className="text-[10px] text-edge-muted">captain model</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Features grid ─────────────────────────────────────────── */
const FEATURES = [
  {
    icon: TrendingUp,
    title: 'Live Intelligence',
    body: 'Track your rank and projected points in real-time as each gameweek unfolds. Leaderboard position updates with every goal, assist, and clean sheet.',
    tag: 'Live',
  },
  {
    icon: Shuffle,
    title: 'AI Transfer Engine',
    body: 'Confidence-scored transfer recommendations combining fixture difficulty, form, ownership trends, and pricing data across your entire budget.',
    tag: 'Pro',
    highlight: true,
  },
  {
    icon: Target,
    title: 'Captain Optimizer',
    body: 'Five proprietary expected-points models surface the optimal captain for every gameweek, weighted by fixture, venue, and recent output.',
    tag: 'Pro',
  },
  {
    icon: BarChart2,
    title: 'Fixture Planner',
    body: '6-gameweek difficulty overlays mapped directly to your squad. Identify the ideal transfer windows and when to activate your chips.',
    tag: 'Core',
  },
  {
    icon: Zap,
    title: 'Differential Radar',
    body: 'Filter by ownership percentile, position, and budget to uncover high-upside players your rivals have missed — before they boom.',
    tag: 'Pro',
  },
  {
    icon: Trophy,
    title: 'Mini-League Intel',
    body: 'Live standings, projected movements, and head-to-head analysis across all your private leagues. Know who to watch each gameweek.',
    tag: 'Core',
  },
]

function FeatureCard({ icon: Icon, title, body, tag, highlight, delay }) {
  return (
    <FadeUp delay={delay}>
      <div className={`card card-hover h-full p-6 rounded-xl transition-all duration-200 ${highlight ? 'border-edge-green/20 bg-edge-green/4' : ''}`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${highlight ? 'bg-edge-green/15' : 'bg-white/5'}`}>
            <Icon size={18} className={highlight ? 'text-edge-green' : 'text-edge-muted'} />
          </div>
          <Badge variant={tag === 'Pro' ? 'green' : tag === 'Live' ? 'lime' : 'muted'} className="text-[10px]">
            {tag}
          </Badge>
        </div>
        <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
        <p className="text-sm text-edge-muted leading-relaxed">{body}</p>
      </div>
    </FadeUp>
  )
}

/* ─── Stat number ───────────────────────────────────────────── */
function StatItem({ value, label, sub }) {
  return (
    <div className="text-center">
      <div className="text-3xl lg:text-4xl font-display font-bold text-white tabular-nums">{value}</div>
      <div className="text-sm font-medium text-white/80 mt-1">{label}</div>
      {sub && <div className="text-xs text-edge-muted mt-0.5">{sub}</div>}
    </div>
  )
}

/* ─── Testimonial card ──────────────────────────────────────── */
function TestimonialCard({ name, handle, rank, avatar, quote, stars, delay }) {
  return (
    <FadeUp delay={delay}>
      <div className="card p-6 h-full flex flex-col">
        <div className="flex items-center gap-0.5 mb-4">
          {Array.from({ length: stars }).map((_, i) => (
            <Star key={i} size={12} className="fill-edge-warning text-edge-warning" />
          ))}
        </div>
        <p className="text-sm text-white/85 leading-relaxed flex-1">"{quote}"</p>
        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/6">
          <div className="w-8 h-8 rounded-full bg-edge-green/15 flex items-center justify-center">
            <span className="text-xs font-bold text-edge-green">{avatar}</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{name}</div>
            <div className="text-xs text-edge-muted">{handle} · {rank}</div>
          </div>
        </div>
      </div>
    </FadeUp>
  )
}

/* ─── Pricing card ──────────────────────────────────────────── */
function PricingCard({ plan, annual, delay }) {
  const navigate = useNavigate()
  const price = annual ? (plan.price * 10).toFixed(2) : plan.price.toFixed(2)

  return (
    <FadeUp delay={delay}>
      <div className={`card h-full p-6 flex flex-col relative rounded-xl transition-all duration-200 ${plan.highlighted ? 'border-edge-green/30 bg-edge-green/4 shadow-green' : 'card-hover'}`}>
        {plan.badge && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <Badge variant={plan.highlighted ? 'green' : 'muted'}>{plan.badge}</Badge>
          </div>
        )}
        <div className="mb-5">
          <div className="text-sm font-semibold text-white mb-1">{plan.name}</div>
          <div className="text-xs text-edge-muted">{plan.description}</div>
        </div>
        <div className="mb-5">
          <div className="flex items-end gap-1">
            <span className="text-3xl font-display font-bold text-white">€{price}</span>
            <span className="text-xs text-edge-muted mb-1">/{annual ? 'yr' : 'mo'}</span>
          </div>
          {annual && (
            <div className="text-xs text-edge-green mt-1">Save {Math.round((1 - 10/12) * 100)}% vs monthly</div>
          )}
        </div>
        <div className="space-y-2.5 flex-1 mb-6">
          {plan.features.map((f) => (
            <div key={f} className="flex items-start gap-2.5">
              <Check size={13} className={`mt-0.5 shrink-0 ${plan.highlighted ? 'text-edge-green' : 'text-edge-muted'}`} />
              <span className="text-xs text-white/80">{f}</span>
            </div>
          ))}
        </div>
        <Button
          variant={plan.highlighted ? 'primary' : 'secondary'}
          size="md"
          className="w-full"
          onClick={() => navigate('/onboarding')}
        >
          {plan.cta}
        </Button>
      </div>
    </FadeUp>
  )
}

/* ─── FAQ accordion ─────────────────────────────────────────── */
function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <FadeUp delay={index * 0.05}>
      <div className="border-b border-white/6">
        <button
          onClick={() => setOpen(v => !v)}
          className="w-full flex items-center justify-between py-5 text-left gap-4"
        >
          <span className="text-sm font-medium text-white">{q}</span>
          <span className="shrink-0 w-5 h-5 rounded-full border border-white/15 flex items-center justify-center text-edge-muted">
            {open ? <Minus size={11} /> : <Plus size={11} />}
          </span>
        </button>
        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="pb-5 text-sm text-edge-muted leading-relaxed pr-8">{a}</div>
        </motion.div>
      </div>
    </FadeUp>
  )
}

/* ─── Footer ────────────────────────────────────────────────── */
function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="bg-edge-surface border-t border-white/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Logo size="md" className="mb-4" />
            <p className="text-xs text-edge-muted leading-relaxed max-w-xs">
              AI-powered FPL intelligence for the 11.2M managers who want to actually win their leagues.
            </p>
          </div>
          {[
            {
              heading: 'Product',
              links: ['Dashboard', 'Pricing', 'Changelog', 'Roadmap'],
            },
            {
              heading: 'Resources',
              links: ['Blog', 'FPL Academy', 'API Docs', 'Status'],
            },
            {
              heading: 'Company',
              links: ['About', 'Careers', 'Privacy', 'Terms'],
            },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <div className="text-xs font-semibold text-white uppercase tracking-wide mb-4">{heading}</div>
              <div className="space-y-3">
                {links.map((l) => (
                  <div key={l}>
                    <button className="text-xs text-edge-muted hover:text-white transition-colors">
                      {l}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="divider pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-edge-muted">© 2025 IP FPL Edge. Not affiliated with Fantasy Premier League Ltd.</span>
          <div className="flex items-center gap-4">
            <Badge variant="green" dot>Live — GW36</Badge>
            <span className="text-xs text-edge-muted">Built for serious managers</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── Main Landing component ────────────────────────────────── */
export default function Landing() {
  const navigate = useNavigate()
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-edge-dark">
      <Navigation />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeUp>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="live-dot" />
                <span className="text-xs font-medium text-edge-muted">GW36 Live · 14,200+ managers tracking</span>
              </div>
            </FadeUp>

            <FadeUp delay={0.05}>
              <h1 className="font-display font-bold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] tracking-tight text-white mb-6">
                Your edge in{' '}
                <span className="text-gradient-green">Fantasy Premier League.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-base lg:text-lg text-edge-muted leading-relaxed mb-8 max-w-xl mx-auto">
                AI-powered transfer intelligence, live rank tracking, and captaincy optimization — built for FPL managers who play to win.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button variant="primary" size="xl" onClick={() => navigate('/onboarding')}>
                  Start Free Trial
                  <ChevronRight size={16} />
                </Button>
                <Button variant="secondary" size="xl" onClick={() => navigate('/dashboard')}>
                  See Dashboard
                </Button>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex items-center justify-center gap-6 mt-8 text-xs text-edge-muted">
                <span className="flex items-center gap-1.5"><Check size={12} className="text-edge-green" /> No credit card</span>
                <span className="flex items-center gap-1.5"><Check size={12} className="text-edge-green" /> 7-day free trial</span>
                <span className="flex items-center gap-1.5"><Check size={12} className="text-edge-green" /> Cancel anytime</span>
              </div>
            </FadeUp>
          </div>

          {/* Dashboard mockup */}
          <FadeUp delay={0.25}>
            <DashboardMockup />
          </FadeUp>
        </div>
      </section>

      {/* ── Social proof bar ── */}
      <section className="border-y border-white/6 bg-edge-surface/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <FadeUp>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatItem value="14,200+" label="Active managers" sub="this season" />
              <StatItem value="↑ 2.3M" label="Avg rank gain" sub="per manager, GW1–36" />
              <StatItem value="87%" label="Captain accuracy" sub="vs 61% FPL avg" />
              <StatItem value="4.8★" label="Average rating" sub="from 1,847 reviews" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-14">
              <div className="section-label mb-3">Intelligence Suite</div>
              <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.5rem)] text-white tracking-tight mb-4">
                Every edge you need.<br className="hidden sm:block" /> In one platform.
              </h2>
              <p className="text-sm text-edge-muted max-w-lg mx-auto leading-relaxed">
                Built on real FPL data. Powered by models trained on five seasons of results.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Analytics showcase ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-edge-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div>
                <div className="section-label mb-3">Transfer Intelligence</div>
                <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.25rem)] text-white tracking-tight mb-5">
                  Stop guessing.<br />Start knowing.
                </h2>
                <p className="text-sm text-edge-muted leading-relaxed mb-8">
                  Our AI Transfer Engine analyses fixture difficulty, form trajectory, ownership trends, and price movements simultaneously — then delivers a single confidence score for every potential transfer in your budget.
                </p>
                <div className="space-y-4">
                  {[
                    { label: 'Fixture difficulty (6GW)', pct: 30 },
                    { label: 'Form trajectory (5GW)',    pct: 25 },
                    { label: 'Ownership momentum',       pct: 20 },
                    { label: 'Price change probability', pct: 15 },
                    { label: 'Historical H2H data',      pct: 10 },
                  ].map(({ label, pct }) => (
                    <div key={label} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-edge-muted">{label}</span>
                        <span className="text-white font-medium">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/6 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-edge-green rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              {/* Transfer card mockup */}
              <div className="card p-5 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white">Top Transfer Recommendation</span>
                  <Badge variant="green">88% confidence</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: 'Transfer Out', name: 'Mykolenko', club: 'EVE', pts: 11, form: 4.5, price: 4.4, neg: true },
                    { label: 'Transfer In',  name: 'Digne',     club: 'AVL', pts: 28, form: 6.8, price: 4.5, neg: false },
                  ].map(({ label, name, club, pts, form, price, neg }) => (
                    <div key={name} className={`rounded-xl p-3.5 border ${neg ? 'bg-edge-danger/5 border-edge-danger/15' : 'bg-edge-success/5 border-edge-success/15'}`}>
                      <div className="text-[10px] text-edge-muted mb-2">{label}</div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <ClubBadge club={club} />
                        <span className="text-sm font-semibold text-white">{name}</span>
                      </div>
                      <div className="space-y-1 text-[10px]">
                        <div className="flex justify-between">
                          <span className="text-edge-muted">Last 5 pts</span>
                          <span className="text-white font-medium">{pts}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-edge-muted">Form</span>
                          <span className="text-white font-medium">{form}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-edge-muted">Price</span>
                          <span className="text-white font-medium">£{price}m</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-edge-surface rounded-lg p-3">
                  <div className="text-[10px] font-semibold text-edge-muted uppercase tracking-wide mb-1.5">AI Reasoning</div>
                  <div className="text-xs text-white/80 leading-relaxed">
                    Digne has started 6/6 and has 3 FDR 1–2 fixtures ahead. Mykolenko faces top-6 opposition in 3 of next 5 gameweeks.
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 h-2 bg-white/6 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-edge-green to-edge-lime rounded-full" style={{ width: '88%' }} />
                  </div>
                  <span className="text-xs font-semibold text-edge-green">88%</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-14">
              <div className="section-label mb-3">Real Managers</div>
              <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.5rem)] text-white tracking-tight">
                Used by managers who take FPL seriously.
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-edge-surface/30">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-12">
              <div className="section-label mb-3">Pricing</div>
              <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.5rem)] text-white tracking-tight mb-4">
                Simple, transparent pricing.
              </h2>
              <p className="text-sm text-edge-muted mb-8">Start free. Upgrade when you're ready. No hidden fees.</p>

              {/* Toggle */}
              <div className="inline-flex items-center gap-3 bg-edge-surface border border-white/8 rounded-xl p-1">
                <button
                  onClick={() => setAnnual(false)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${!annual ? 'bg-white/10 text-white' : 'text-edge-muted'}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setAnnual(true)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${annual ? 'bg-white/10 text-white' : 'text-edge-muted'}`}
                >
                  Annual
                  <Badge variant="lime" className="text-[9px] py-0">Save 17%</Badge>
                </button>
              </div>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} annual={annual} delay={i * 0.07} />
            ))}
          </div>

          <FadeUp delay={0.2}>
            <div className="mt-10 text-center">
              <p className="text-xs text-edge-muted">
                All plans include a 14-day money-back guarantee. Pro trial requires no credit card.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Comparison strip ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <div className="card p-8 rounded-2xl">
              <div className="text-center mb-8">
                <h3 className="font-display font-bold text-xl text-white mb-2">How does it compare?</h3>
                <p className="text-xs text-edge-muted">IP FPL Edge vs the official FPL site</p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div />
                <div className="text-center font-semibold text-edge-muted pb-3 border-b border-white/6">Official FPL</div>
                <div className="text-center font-semibold text-edge-green pb-3 border-b border-edge-green/20">IP FPL Edge</div>
                {[
                  ['Live rank tracking',       false, true],
                  ['AI transfer recommendations', false, true],
                  ['Captain optimizer',        false, true],
                  ['Fixture difficulty map',   'Basic', 'Advanced'],
                  ['Price change alerts',      false, true],
                  ['Mini-league rivalry',      'Basic', 'Full intel'],
                  ['xG / xA data',             false, true],
                  ['Chip strategy planner',    false, true],
                ].map(([feature, fpl, edge]) => (
                  <>
                    <div className="py-3 border-b border-white/6 text-edge-muted">{feature}</div>
                    <div className="py-3 border-b border-white/6 text-center">
                      {fpl === false ? (
                        <span className="text-edge-danger/70">—</span>
                      ) : (
                        <span className="text-edge-muted">{fpl}</span>
                      )}
                    </div>
                    <div className="py-3 border-b border-white/6 text-center">
                      {edge === true ? (
                        <Check size={14} className="text-edge-green mx-auto" />
                      ) : (
                        <span className="text-edge-green">{edge}</span>
                      )}
                    </div>
                  </>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-edge-surface/30">
        <div className="max-w-2xl mx-auto">
          <FadeUp>
            <div className="text-center mb-12">
              <div className="section-label mb-3">FAQ</div>
              <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.25rem)] text-white tracking-tight">
                Common questions.
              </h2>
            </div>
          </FadeUp>
          <div>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={item.q} {...item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <div className="card p-12 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-hero opacity-60 pointer-events-none" />
              <div className="relative">
                <div className="section-label mb-4">Get started today</div>
                <h2 className="font-display font-bold text-[clamp(1.75rem,4vw,2.5rem)] text-white tracking-tight mb-4">
                  Ready to get your edge?
                </h2>
                <p className="text-sm text-edge-muted mb-8 max-w-md mx-auto">
                  Join 14,200+ managers who've improved their rank this season with IP FPL Edge.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="primary" size="xl" onClick={() => navigate('/onboarding')}>
                    Start Free — €1.99/mo
                    <ChevronRight size={16} />
                  </Button>
                  <Button variant="secondary" size="xl" onClick={() => navigate('/pricing')}>
                    Compare plans
                  </Button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  )
}
