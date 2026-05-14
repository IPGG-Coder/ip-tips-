import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUp, ArrowDown, TrendingUp, AlertTriangle,
  Zap, Star, ChevronRight, BarChart2, Target,
  Shuffle, Trophy, Info, Clock, Check
} from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import {
  MOCK_MANAGER, MOCK_SQUAD, MOCK_AI_INSIGHTS,
  MOCK_MINI_LEAGUES, MOCK_PRICE_CHANGES, MOCK_TRANSFERS, MOCK_FIXTURES
} from '../data/mock'
import { formatRank, fixtureDifficulty, positionLabel } from '../lib/utils'

/* ─── Club colors ─────────────────────────────────────────── */
const CLUB_COLORS = {
  LIV: '#C8102E', ARS: '#EF0107', MCI: '#6CABDD', CHE: '#034694',
  AVL: '#95BFE5', TOT: '#132257', BRE: '#E30613', BHA: '#0057B8',
  NEW: '#241F20', FUL: '#CC0000', EVE: '#003399', WOL: '#FDB913',
  NOT: '#DD0000', CRY: '#1B458F', BUR: '#6C1D45', LEI: '#003090',
}

function ClubTag({ club, small }) {
  const color = CLUB_COLORS[club] || '#9FB0C0'
  return (
    <span
      className={`inline-flex items-center justify-center font-bold rounded shrink-0 ${small ? 'text-[9px] w-7 h-4.5' : 'text-[10px] w-8 h-5'}`}
      style={{ backgroundColor: color + '25', color, border: `1px solid ${color}35` }}
    >
      {club}
    </span>
  )
}

/* ─── Section wrapper ─────────────────────────────────────── */
function Section({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`card p-5 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-semibold text-white">{title}</div>
            {subtitle && <div className="text-xs text-edge-muted mt-0.5">{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

/* ─── Stat card ────────────────────────────────────────────── */
function StatCard({ label, value, sub, subColor = 'text-edge-muted', icon: Icon, accent }) {
  return (
    <div className={`card p-4 ${accent ? 'border-edge-green/20 bg-edge-green/4' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-edge-muted">{label}</span>
        {Icon && (
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accent ? 'bg-edge-green/15' : 'bg-white/5'}`}>
            <Icon size={14} className={accent ? 'text-edge-green' : 'text-edge-muted'} />
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-white tabular-nums leading-none mb-1.5">{value}</div>
      {sub && <div className={`text-xs font-medium ${subColor}`}>{sub}</div>}
    </div>
  )
}

/* ─── Live points section ─────────────────────────────────── */
function LivePointsWidget() {
  const mgr = MOCK_MANAGER
  const starters = MOCK_SQUAD.filter(p => !p.isBench)
  const bench    = MOCK_SQUAD.filter(p => p.isBench)

  const positions = { 1: [], 2: [], 3: [], 4: [] }
  starters.forEach(p => positions[p.pos].push(p))

  const rows = [
    { label: 'GK',  players: positions[1] },
    { label: 'DEF', players: positions[2] },
    { label: 'MID', players: positions[3] },
    { label: 'FWD', players: positions[4] },
  ]

  return (
    <Section
      title="Live Squad"
      subtitle={`GW${mgr.gameweek} · ${starters.reduce((s, p) => s + p.livePoints, 0)} pts live`}
      action={<Badge variant="green" dot>Live</Badge>}
    >
      <div className="space-y-4">
        {rows.map(({ label, players }) => (
          <div key={label}>
            <div className="text-[10px] font-semibold text-edge-muted/60 uppercase tracking-widest mb-2">{label}</div>
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${players.length}, 1fr)` }}>
              {players.map((p) => (
                <div key={p.id} className={`relative rounded-xl p-3 text-center transition-all ${p.isCaptain ? 'bg-edge-green/10 border border-edge-green/20' : p.isViceCaptain ? 'bg-white/4 border border-edge-warning/15' : 'bg-edge-surface border border-white/6'}`}>
                  {p.isCaptain && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-sm bg-edge-green flex items-center justify-center">
                      <span className="text-[9px] font-bold text-edge-dark">C</span>
                    </span>
                  )}
                  {p.isViceCaptain && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-sm bg-edge-warning/20 border border-edge-warning/30 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-edge-warning">V</span>
                    </span>
                  )}
                  <ClubTag club={p.club} small />
                  <div className="text-xs font-semibold text-white mt-1.5 truncate">{p.name.split(' ').pop()}</div>
                  <div className="text-lg font-bold text-white tabular-nums mt-1">{p.isCaptain ? p.livePoints * 2 : p.livePoints}</div>
                  {p.yellowFlag && <AlertTriangle size={9} className="text-edge-warning mx-auto mt-1" />}
                </div>
              ))}
            </div>
          </div>
        ))}
        {/* Bench */}
        <div>
          <div className="text-[10px] font-semibold text-edge-muted/60 uppercase tracking-widest mb-2">Bench</div>
          <div className="grid grid-cols-4 gap-2">
            {bench.map((p, i) => (
              <div key={p.id} className="rounded-xl p-2.5 text-center bg-edge-surface/50 border border-white/4 opacity-60">
                {i === 0 && <span className="text-[9px] text-edge-muted block mb-0.5">1st sub</span>}
                <ClubTag club={p.club} small />
                <div className="text-xs font-medium text-white/70 mt-1 truncate">{p.name.split(' ').pop()}</div>
                <div className="text-sm font-bold text-white/70 tabular-nums mt-0.5">{p.livePoints}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ─── Fixture ticker ──────────────────────────────────────── */
const FDR_STYLE = {
  easy:   { label: 'Easy',   bg: 'bg-edge-success/15 text-edge-success border-edge-success/20' },
  medium: { label: 'Mid',    bg: 'bg-edge-warning/15 text-edge-warning border-edge-warning/20' },
  hard:   { label: 'Hard',   bg: 'bg-edge-danger/15  text-edge-danger  border-edge-danger/20' },
}

function FixtureWidget() {
  const squads = ['LIV', 'ARS', 'MCI', 'CHE']
  const clubFixtures = {}
  MOCK_FIXTURES.forEach(f => { clubFixtures[f.club] = f.next6 })

  return (
    <Section
      title="Fixture Planner"
      subtitle="Next 6 gameweeks"
      action={
        <Button variant="ghost" size="sm" className="text-xs">
          Full grid <ChevronRight size={12} />
        </Button>
      }
    >
      <div className="overflow-x-auto no-scrollbar -mx-1">
        <table className="w-full text-xs min-w-[480px]">
          <thead>
            <tr>
              <th className="text-left pb-2 pr-3 text-edge-muted font-medium w-16">Club</th>
              {[37, 38, 39, 40, 41, 42].map(gw => (
                <th key={gw} className="pb-2 text-center text-edge-muted font-medium">GW{gw}</th>
              ))}
            </tr>
          </thead>
          <tbody className="space-y-1">
            {squads.map((club) => {
              const fixtures = clubFixtures[club] || []
              return (
                <tr key={club} className="border-t border-white/4">
                  <td className="py-2 pr-3">
                    <ClubTag club={club} />
                  </td>
                  {fixtures.map((f, i) => {
                    const diff = fixtureDifficulty(f.fdr)
                    const style = FDR_STYLE[diff]
                    return (
                      <td key={i} className="py-2 text-center">
                        <span className={`inline-flex flex-col items-center justify-center text-[9px] font-semibold rounded w-12 py-1 border ${style.bg}`}>
                          <span>{f.opp}</span>
                          <span className="opacity-70">{f.home ? 'H' : 'A'}</span>
                        </span>
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

/* ─── AI insights ─────────────────────────────────────────── */
const INSIGHT_ICON = {
  transfer:     Shuffle,
  captain:      Target,
  differential: Zap,
  chip:         Star,
}

const INSIGHT_VARIANT = {
  high:   'green',
  medium: 'warning',
  low:    'muted',
}

function AIInsightsWidget() {
  return (
    <Section
      title="AI Insights"
      subtitle="Personalized to your squad"
      action={<Badge variant="lime">Pro</Badge>}
    >
      <div className="space-y-3">
        {MOCK_AI_INSIGHTS.map((insight) => {
          const Icon = INSIGHT_ICON[insight.type] || Zap
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex gap-3 p-3 rounded-xl bg-edge-surface/60 border border-white/6 hover:border-white/10 transition-all cursor-pointer group"
            >
              <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 ${insight.priority === 'high' ? 'bg-edge-green/15' : 'bg-white/5'}`}>
                <Icon size={14} className={insight.priority === 'high' ? 'text-edge-green' : 'text-edge-muted'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-white">{insight.title}</span>
                  <Badge variant={INSIGHT_VARIANT[insight.priority]} className="text-[9px] py-0.5 px-1.5 shrink-0">
                    {insight.tag}
                  </Badge>
                </div>
                <p className="text-xs text-edge-muted leading-relaxed">{insight.body}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1 bg-white/6 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-edge-green rounded-full"
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-edge-green">{insight.confidence}%</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}

/* ─── Transfer planner ────────────────────────────────────── */
function TransferWidget() {
  const [selected, setSelected] = useState(0)
  const transfer = MOCK_TRANSFERS[selected]

  return (
    <Section
      title="Transfer Planner"
      subtitle={`${MOCK_MANAGER.freeTransfers} free transfer · £${MOCK_MANAGER.bank.toFixed(1)}m bank`}
      action={
        <Badge variant={MOCK_MANAGER.freeTransfers > 0 ? 'success' : 'muted'}>
          {MOCK_MANAGER.freeTransfers} FT
        </Badge>
      }
    >
      {/* Tabs */}
      <div className="flex gap-1 mb-4">
        {MOCK_TRANSFERS.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setSelected(i)}
            className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition-all ${selected === i ? 'bg-edge-green/10 text-edge-green border border-edge-green/20' : 'text-edge-muted hover:text-white hover:bg-white/5'}`}
          >
            Option {i + 1}
          </button>
        ))}
      </div>

      {/* Transfer cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { ...transfer.out, label: 'Transfer Out', neg: true },
          { ...transfer.in,  label: 'Transfer In',  neg: false },
        ].map(({ label, name, club, price, form, pts5, neg }) => (
          <div key={name} className={`rounded-xl p-3.5 border ${neg ? 'bg-edge-danger/5 border-edge-danger/15' : 'bg-edge-success/5 border-edge-success/15'}`}>
            <div className="text-[10px] text-edge-muted mb-2.5">{label}</div>
            <div className="flex items-center gap-1.5 mb-3">
              <ClubTag club={club} />
              <div>
                <div className="text-sm font-semibold text-white">{name}</div>
                <div className="text-[10px] text-edge-muted">{positionLabel(2)}</div>
              </div>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-edge-muted">L5 pts</span>
                <span className="font-medium text-white">{pts5}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-edge-muted">Form</span>
                <span className="font-medium text-white">{form}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-edge-muted">Price</span>
                <span className="font-medium text-white">£{price}m</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Confidence bar */}
      <div className="bg-edge-surface rounded-xl p-3.5 mb-3">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-medium text-white">AI Confidence</span>
          <span className="text-sm font-bold text-edge-green">{transfer.confidence}%</span>
        </div>
        <div className="h-2 bg-white/6 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-edge-green to-edge-lime rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${transfer.confidence}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="bg-edge-surface/60 rounded-xl p-3">
        <div className="text-[10px] font-semibold text-edge-muted uppercase tracking-wide mb-1.5">Reasoning</div>
        <p className="text-xs text-white/80 leading-relaxed">{transfer.reasoning}</p>
      </div>

      {transfer.costHits > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-edge-warning">
          <AlertTriangle size={12} />
          <span>−{transfer.costHits} pts hit required</span>
        </div>
      )}

      <Button variant="primary" size="md" className="w-full mt-4">
        <Check size={14} /> Confirm Transfer
      </Button>
    </Section>
  )
}

/* ─── Mini-leagues ────────────────────────────────────────── */
function MiniLeagueWidget() {
  const [activeLeague, setActiveLeague] = useState(0)
  const league = MOCK_MINI_LEAGUES[activeLeague]

  return (
    <Section
      title="Mini-Leagues"
      action={
        <div className="flex gap-1">
          {MOCK_MINI_LEAGUES.map((l, i) => (
            <button
              key={l.name}
              onClick={() => setActiveLeague(i)}
              className={`text-xs px-2 py-1 rounded-md font-medium transition-all ${activeLeague === i ? 'bg-white/10 text-white' : 'text-edge-muted hover:text-white'}`}
            >
              L{i + 1}
            </button>
          ))}
        </div>
      }
    >
      <div className="text-xs text-edge-muted mb-3 font-medium">{league.name}</div>
      <div className="space-y-1.5">
        {league.managers.map((m) => (
          <div
            key={m.name}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${m.isMe ? 'bg-edge-green/8 border border-edge-green/15' : 'bg-edge-surface/50 border border-white/5'}`}
          >
            <span className={`text-xs font-bold w-5 text-center tabular-nums ${m.rank === 1 ? 'text-edge-warning' : m.isMe ? 'text-edge-green' : 'text-edge-muted'}`}>
              {m.rank}
            </span>
            <div className="flex-1 min-w-0">
              <div className={`text-xs font-semibold truncate ${m.isMe ? 'text-edge-green' : 'text-white'}`}>
                {m.isMe ? 'You' : m.name}
              </div>
              <div className="text-[10px] text-edge-muted">{m.pts} pts</div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-white tabular-nums">{m.gwPts}</span>
              <span className="text-[9px] text-edge-muted">GW</span>
              {m.delta !== 0 && (
                <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${m.delta > 0 ? 'text-edge-success' : 'text-edge-danger'}`}>
                  {m.delta > 0 ? <ArrowUp size={9} /> : <ArrowDown size={9} />}
                  {Math.abs(m.delta)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {league.managers.length < league.totalManagers && (
        <div className="mt-3 text-center">
          <button className="text-xs text-edge-muted hover:text-white transition-colors">
            View all {league.totalManagers} managers →
          </button>
        </div>
      )}
    </Section>
  )
}

/* ─── Price changes ───────────────────────────────────────── */
function PriceWidget() {
  return (
    <Section title="Price Changes" subtitle="Next 24h predictions">
      <div className="space-y-1 mb-4">
        <div className="text-[10px] font-semibold text-edge-success uppercase tracking-wide mb-2">Rising</div>
        {MOCK_PRICE_CHANGES.rising.map((p) => (
          <div key={p.name} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-edge-success/5 border border-edge-success/10">
            <ClubTag club={p.club} small />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white">{p.name}</div>
              <div className="text-[10px] text-edge-muted">£{p.price}m · Form {p.form}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-edge-success">+£0.1m</div>
              <div className="text-[10px] text-edge-muted">{p.probability}% prob</div>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-1">
        <div className="text-[10px] font-semibold text-edge-danger uppercase tracking-wide mb-2">Falling</div>
        {MOCK_PRICE_CHANGES.falling.map((p) => (
          <div key={p.name} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-edge-danger/5 border border-edge-danger/10">
            <ClubTag club={p.club} small />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white">{p.name}</div>
              <div className="text-[10px] text-edge-muted">£{p.price}m · Form {p.form}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-edge-danger">-£0.1m</div>
              <div className="text-[10px] text-edge-muted">{p.probability}% prob</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ─── Captaincy widget ────────────────────────────────────── */
function CaptaincyWidget() {
  const captain = MOCK_SQUAD.find(p => p.isCaptain)
  const options = [
    { name: 'Salah',     club: 'LIV', xPts: 13.2, confidence: 91, form: 12.0, opp: 'WOL (H)', isSelected: true },
    { name: 'Palmer',    club: 'CHE', xPts: 9.8,  confidence: 74, form: 9.5,  opp: 'NOT (H)' },
    { name: 'Haaland',   club: 'MCI', xPts: 8.4,  confidence: 67, form: 8.4,  opp: 'WOL (H)' },
  ]

  return (
    <Section title="Captain Optimizer" action={<Badge variant="lime">5 models</Badge>}>
      <div className="space-y-2.5">
        {options.map((p, i) => (
          <div
            key={p.name}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl border transition-all ${p.isSelected ? 'bg-edge-green/8 border-edge-green/20' : 'bg-edge-surface/50 border-white/5 hover:border-white/10'}`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${p.isSelected ? 'bg-edge-green text-edge-dark' : 'bg-white/10 text-edge-muted'}`}>
              {i + 1}
            </div>
            <ClubTag club={p.club} small />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">{p.name}</span>
                {p.isSelected && <span className="text-[9px] font-bold text-edge-dark bg-edge-green rounded-sm px-1">C</span>}
              </div>
              <div className="text-[10px] text-edge-muted">{p.opp}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-white">{p.xPts} <span className="font-normal text-edge-muted text-[10px]">xPts</span></div>
              <div className="text-[10px] text-edge-green">{p.confidence}%</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ─── Dashboard page ──────────────────────────────────────── */
export default function Dashboard() {
  const mgr = MOCK_MANAGER
  const rankDelta = mgr.previousRank - mgr.overallRank

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-display font-bold text-white">Good evening, James</h1>
            <p className="text-xs text-edge-muted mt-0.5">GW{mgr.gameweek} is live — {mgr.livePoints} pts scored so far</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="muted">{mgr.freeTransfers} FT</Badge>
            {mgr.benchBoostAvailable && <Badge variant="lime">BB available</Badge>}
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard
            label="Live Points"
            value={mgr.livePoints}
            sub={`+${mgr.livePoints - mgr.avgPoints} vs avg`}
            subColor="text-edge-success"
            icon={BarChart2}
            accent
          />
          <StatCard
            label="Overall Rank"
            value={formatRank(mgr.overallRank)}
            sub={`↑ ${(rankDelta / 1000).toFixed(0)}K this GW`}
            subColor="text-edge-success"
            icon={TrendingUp}
          />
          <StatCard
            label="Captain Pts"
            value={`${(MOCK_SQUAD.find(p => p.isCaptain)?.livePoints || 0) * 2}`}
            sub="Salah × 2"
            subColor="text-edge-green"
            icon={Target}
          />
          <StatCard
            label="Proj. Total"
            value={mgr.projectedPoints}
            sub="projected final"
            subColor="text-edge-muted"
            icon={Clock}
          />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Live squad — wide */}
          <div className="lg:col-span-2">
            <LivePointsWidget />
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <CaptaincyWidget />
            <PriceWidget />
          </div>
        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <TransferWidget />
          </div>
          <div className="space-y-4">
            <MiniLeagueWidget />
          </div>
        </div>

        {/* Third row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FixtureWidget />
          </div>
          <div>
            <AIInsightsWidget />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
