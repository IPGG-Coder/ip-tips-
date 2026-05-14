import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, ChevronLeft, Check, BarChart2,
  Target, Shuffle, Trophy, Zap, Users
} from 'lucide-react'
import Logo from '../components/ui/Logo'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

const STEPS = ['Account', 'Connect FPL', 'Choose Plan', 'Done']

const PLANS_SUMMARY = [
  {
    id: 'basic',
    name: 'Basic',
    price: '€1.99/mo',
    description: 'Live tracking essentials',
    features: ['Live rank & points', 'Fixtures', 'Price alerts'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '€6.99/mo',
    description: 'Full intelligence suite',
    features: ['AI Transfers', 'Captain model', 'Differentials'],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '€14.99/mo',
    description: 'Maximum competitive edge',
    features: ['Priority AI', 'Early price intel', 'API access'],
  },
]

/* ─── Step indicator ─────────────────────────────────────── */
function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className={`flex items-center gap-2 ${i <= current ? '' : 'opacity-40'}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${i < current ? 'bg-edge-green text-edge-dark' : i === current ? 'bg-edge-green/15 text-edge-green border border-edge-green/40' : 'bg-white/8 text-edge-muted border border-white/10'}`}>
              {i < current ? <Check size={12} /> : i + 1}
            </div>
            <span className={`text-xs font-medium hidden sm:block ${i === current ? 'text-white' : 'text-edge-muted'}`}>
              {step}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`w-8 h-px ${i < current ? 'bg-edge-green' : 'bg-white/10'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── Step 0: Account ────────────────────────────────────── */
function StepAccount({ onNext }) {
  const [form, setForm] = useState({ email: '', password: '', name: '' })

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-white mb-2">Create your account</h2>
      <p className="text-sm text-edge-muted mb-8">Start your 7-day free trial. No credit card required.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-edge-muted mb-1.5">Full name</label>
          <input
            type="text"
            placeholder="James Thornton"
            className="w-full bg-edge-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-edge-muted/50 outline-none focus:border-edge-green/50 transition-colors"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-edge-muted mb-1.5">Email address</label>
          <input
            type="email"
            placeholder="james@example.com"
            className="w-full bg-edge-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-edge-muted/50 outline-none focus:border-edge-green/50 transition-colors"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-edge-muted mb-1.5">Password</label>
          <input
            type="password"
            placeholder="Minimum 8 characters"
            className="w-full bg-edge-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-edge-muted/50 outline-none focus:border-edge-green/50 transition-colors"
            value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-6 mb-6">
        <div className="h-px flex-1 bg-white/8" />
        <span className="text-xs text-edge-muted">or continue with</span>
        <div className="h-px flex-1 bg-white/8" />
      </div>

      <button className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 font-medium text-sm py-3 rounded-xl hover:bg-white/90 transition-all mb-8">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
          <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
          <path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332Z" fill="#FBBC05"/>
          <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58Z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      <p className="text-xs text-center text-edge-muted mb-8">
        By signing up you agree to our{' '}
        <span className="text-white/70 hover:text-white cursor-pointer">Terms of Service</span>{' '}
        and{' '}
        <span className="text-white/70 hover:text-white cursor-pointer">Privacy Policy</span>.
      </p>

      <Button variant="primary" size="xl" className="w-full" onClick={onNext}>
        Create account
        <ChevronRight size={16} />
      </Button>
    </div>
  )
}

/* ─── Step 1: Connect FPL ────────────────────────────────── */
function StepConnect({ onNext, onBack }) {
  const [teamId, setTeamId] = useState('')
  const [synced, setSynced] = useState(false)

  const handleSync = () => {
    if (!teamId) return
    setTimeout(() => setSynced(true), 800)
  }

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-white mb-2">Connect your FPL team</h2>
      <p className="text-sm text-edge-muted mb-8">
        Enter your FPL Team ID to sync your squad, rank, and history.
      </p>

      <div className="mb-4">
        <label className="block text-xs font-medium text-edge-muted mb-1.5">FPL Team ID</label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. 4832917"
            className="flex-1 bg-edge-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-edge-muted/50 outline-none focus:border-edge-green/50 transition-colors"
            value={teamId}
            onChange={e => setTeamId(e.target.value)}
          />
          <Button variant={synced ? 'secondary' : 'primary'} size="md" onClick={handleSync}>
            {synced ? <><Check size={14} /> Synced</> : 'Sync'}
          </Button>
        </div>
        <p className="text-[11px] text-edge-muted mt-2">
          Find your Team ID at fantasy.premierleague.com → Points → it's in the URL: /entry/<strong className="text-white/70">XXXXXXX</strong>/history
        </p>
      </div>

      {synced && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-edge-success/8 border border-edge-success/20 rounded-xl p-4 mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Check size={14} className="text-edge-success" />
            <span className="text-sm font-semibold text-white">Team synced successfully</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <div className="text-edge-muted">Team</div>
              <div className="font-semibold text-white mt-0.5">Thornton FC</div>
            </div>
            <div>
              <div className="text-edge-muted">Total pts</div>
              <div className="font-semibold text-white mt-0.5">1,986</div>
            </div>
            <div>
              <div className="text-edge-muted">Overall rank</div>
              <div className="font-semibold text-white mt-0.5">42,847</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* How to find team ID */}
      <div className="card p-4 mb-8">
        <div className="text-xs font-semibold text-white mb-2">How to find your Team ID</div>
        <div className="space-y-2">
          {[
            'Visit fantasy.premierleague.com',
            'Click "Points" in the navigation',
            'Look at the URL — it contains your team ID',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-edge-muted">
              <span className="w-4 h-4 rounded-full bg-white/8 flex items-center justify-center text-[10px] font-bold text-white/50 shrink-0 mt-0.5">
                {i + 1}
              </span>
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack}>
          <ChevronLeft size={15} /> Back
        </Button>
        <Button variant="primary" size="lg" className="flex-1" onClick={onNext}>
          {synced ? 'Continue' : 'Skip for now'}
          <ChevronRight size={15} />
        </Button>
      </div>
    </div>
  )
}

/* ─── Step 2: Choose plan ────────────────────────────────── */
function StepPlan({ onNext, onBack }) {
  const [selected, setSelected] = useState('pro')

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-white mb-2">Choose your plan</h2>
      <p className="text-sm text-edge-muted mb-8">Start with a free trial. Upgrade or cancel anytime.</p>

      <div className="space-y-3 mb-8">
        {PLANS_SUMMARY.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelected(plan.id)}
            className={`w-full text-left rounded-xl p-4 border transition-all duration-150 ${selected === plan.id ? plan.highlighted ? 'border-edge-green/40 bg-edge-green/6' : 'border-white/20 bg-white/4' : 'border-white/8 hover:border-white/14'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selected === plan.id ? plan.highlighted ? 'border-edge-green' : 'border-white' : 'border-edge-muted/40'}`}>
                  {selected === plan.id && (
                    <div className={`w-2 h-2 rounded-full ${plan.highlighted ? 'bg-edge-green' : 'bg-white'}`} />
                  )}
                </div>
                <span className="text-sm font-semibold text-white">{plan.name}</span>
                {plan.badge && <Badge variant="green" className="text-[10px]">{plan.badge}</Badge>}
              </div>
              <span className={`text-sm font-bold ${plan.highlighted ? 'text-edge-green' : 'text-white'}`}>
                {plan.price}
              </span>
            </div>
            <p className="text-xs text-edge-muted ml-6 mb-2">{plan.description}</p>
            <div className="flex gap-4 ml-6">
              {plan.features.map((f) => (
                <div key={f} className="flex items-center gap-1 text-[11px] text-edge-muted">
                  <Check size={10} className="text-edge-green" /> {f}
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-edge-surface rounded-xl p-3.5 mb-8 flex items-start gap-2.5">
        <Check size={14} className="text-edge-green mt-0.5 shrink-0" />
        <p className="text-xs text-edge-muted leading-relaxed">
          Pro plan includes a <strong className="text-white">7-day free trial</strong> — no payment required until day 8. You'll receive a reminder before any charge.
        </p>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack}>
          <ChevronLeft size={15} /> Back
        </Button>
        <Button variant="primary" size="lg" className="flex-1" onClick={onNext}>
          Start free trial
          <ChevronRight size={15} />
        </Button>
      </div>
    </div>
  )
}

/* ─── Step 3: Done ───────────────────────────────────────── */
function StepDone({ onFinish }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-16 h-16 rounded-full bg-edge-green/15 border border-edge-green/30 flex items-center justify-center mx-auto mb-6"
      >
        <Check size={28} className="text-edge-green" />
      </motion.div>

      <h2 className="font-display font-bold text-2xl text-white mb-3">You're all set.</h2>
      <p className="text-sm text-edge-muted mb-10 max-w-sm mx-auto leading-relaxed">
        Welcome to IP FPL Edge. Your squad is synced and your AI insights are being generated.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-10">
        {[
          { icon: BarChart2, label: 'Live rank',    desc: 'Tracking' },
          { icon: Target,    label: 'Captain AI',   desc: 'Ready' },
          { icon: Shuffle,   label: 'Transfers',    desc: '2 found' },
        ].map(({ icon: Icon, label, desc }) => (
          <div key={label} className="card p-4 text-center">
            <div className="w-8 h-8 rounded-lg bg-edge-green/10 flex items-center justify-center mx-auto mb-2">
              <Icon size={16} className="text-edge-green" />
            </div>
            <div className="text-xs font-semibold text-white">{label}</div>
            <div className="text-[10px] text-edge-green mt-0.5">{desc}</div>
          </div>
        ))}
      </div>

      <Button variant="primary" size="xl" className="w-full" onClick={onFinish}>
        Go to Dashboard
        <ChevronRight size={16} />
      </Button>
    </div>
  )
}

/* ─── Main Onboarding ─────────────────────────────────────── */
export default function Onboarding() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()

  const FEATURES_SIDEBAR = [
    { icon: BarChart2, text: 'Live rank & points' },
    { icon: Shuffle,   text: 'AI transfer engine' },
    { icon: Target,    text: 'Captain optimizer' },
    { icon: Zap,       text: 'Differential radar' },
    { icon: Trophy,    text: 'Mini-league intel' },
    { icon: Users,     text: '14,200+ managers' },
  ]

  return (
    <div className="min-h-screen bg-edge-dark flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-96 bg-edge-surface border-r border-white/6 p-10 shrink-0">
        <Logo size="md" className="mb-12" />

        <div className="flex-1">
          <div className="section-label mb-4">What you're getting</div>
          <div className="space-y-4">
            {FEATURES_SIDEBAR.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-edge-green/10 flex items-center justify-center shrink-0">
                  <Icon size={14} className="text-edge-green" />
                </div>
                <span className="text-sm text-white/80">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 card p-5 rounded-xl">
            <div className="flex items-center gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FFB020">
                  <path d="M6 1l1.5 3H11l-2.75 2 1 3.25L6 7.5 2.75 9.25l1-3.25L1 4h3.5z"/>
                </svg>
              ))}
            </div>
            <p className="text-xs text-white/80 leading-relaxed mb-3">
              "Moved from 320K to under 15K this season. The fixture planner alone paid for itself."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-edge-green/15 flex items-center justify-center">
                <span className="text-[9px] font-bold text-edge-green">CW</span>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Ciarán Walsh</div>
                <div className="text-[10px] text-edge-muted">OR: 14,882</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-edge-muted">
          Not affiliated with Fantasy Premier League Ltd.
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col">
        {/* Top nav */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/6 lg:hidden">
          <Logo size="sm" />
          <button onClick={() => navigate('/')} className="text-xs text-edge-muted hover:text-white">
            ← Back
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <StepIndicator current={step} />

            <div className="card p-8 rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && <StepAccount onNext={() => setStep(1)} />}
                  {step === 1 && <StepConnect onNext={() => setStep(2)} onBack={() => setStep(0)} />}
                  {step === 2 && <StepPlan onNext={() => setStep(3)} onBack={() => setStep(1)} />}
                  {step === 3 && <StepDone onFinish={() => navigate('/dashboard')} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
