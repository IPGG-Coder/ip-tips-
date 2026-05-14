import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ChevronRight, Zap, Shield, Clock } from 'lucide-react'
import Navigation from '../components/layout/Navigation'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { PRICING_PLANS, FAQ_ITEMS } from '../data/mock'
import { cn } from '../lib/utils'

function PricingFAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/6">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="text-sm font-medium text-white">{q}</span>
        <span className="shrink-0 text-edge-muted text-lg leading-none">{open ? '−' : '+'}</span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <div className="pb-5 text-sm text-edge-muted leading-relaxed">{a}</div>
      </motion.div>
    </div>
  )
}

function FadeUp({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* Full comparison table */
const COMPARE_ROWS = [
  { feature: 'Live rank & points',       basic: true,     pro: true,     elite: true },
  { feature: 'Fixture difficulty (6GW)', basic: true,     pro: true,     elite: true },
  { feature: 'Basic squad analytics',   basic: true,     pro: true,     elite: true },
  { feature: 'Price change alerts',     basic: true,     pro: true,     elite: true },
  { feature: 'Mini-leagues',            basic: '1 league', pro: 'Unlimited', elite: 'Unlimited' },
  { feature: 'AI Transfer Engine',      basic: false,    pro: true,     elite: true },
  { feature: 'Captain Optimizer',       basic: false,    pro: '5 models', elite: '5 models' },
  { feature: 'Differential Radar',      basic: false,    pro: true,     elite: true },
  { feature: 'xG / xA analytics',       basic: false,    pro: true,     elite: true },
  { feature: 'Chip strategy planner',   basic: false,    pro: true,     elite: true },
  { feature: 'Transfer confidence score', basic: false,  pro: true,     elite: true },
  { feature: 'Push notifications',      basic: false,    pro: true,     elite: true },
  { feature: 'Pre-deadline alerts',     basic: false,    pro: false,    elite: true },
  { feature: 'Priority AI insights',    basic: false,    pro: false,    elite: true },
  { feature: 'Early price change intel',basic: false,    pro: false,    elite: true },
  { feature: 'Historical pattern data', basic: false,    pro: false,    elite: true },
  { feature: 'API access (beta)',        basic: false,    pro: false,    elite: true },
  { feature: 'Priority support',        basic: false,    pro: false,    elite: true },
]

function CellValue({ val }) {
  if (val === true)  return <Check size={14} className="text-edge-green mx-auto" />
  if (val === false) return <span className="text-edge-muted/40 text-xs">—</span>
  return <span className="text-xs text-white/80">{val}</span>
}

export default function Pricing() {
  const navigate  = useNavigate()
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-edge-dark">
      <Navigation />

      <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <FadeUp>
            <div className="text-center mb-12">
              <div className="section-label mb-3">Pricing</div>
              <h1 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-white tracking-tight mb-4">
                Simple pricing.<br />No surprises.
              </h1>
              <p className="text-sm text-edge-muted max-w-md mx-auto mb-8">
                Start free for 7 days. Cancel anytime. Pricing in euros — billed per manager.
              </p>

              {/* Billing toggle */}
              <div className="inline-flex items-center gap-3 bg-edge-surface border border-white/8 rounded-xl p-1">
                <button
                  onClick={() => setAnnual(false)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${!annual ? 'bg-white/10 text-white' : 'text-edge-muted hover:text-white/70'}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setAnnual(true)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${annual ? 'bg-white/10 text-white' : 'text-edge-muted hover:text-white/70'}`}
                >
                  Annual
                  <Badge variant="lime" className="text-[10px]">Save 17%</Badge>
                </button>
              </div>
            </div>
          </FadeUp>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-16">
            {PRICING_PLANS.map((plan, i) => {
              const price = annual ? (plan.price * 10).toFixed(2) : plan.price.toFixed(2)
              return (
                <FadeUp key={plan.id} delay={i * 0.07}>
                  <div className={cn(
                    'card flex flex-col h-full p-7 rounded-2xl relative',
                    plan.highlighted ? 'border-edge-green/30 bg-edge-green/4 shadow-green' : 'card-hover',
                  )}>
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge variant={plan.highlighted ? 'green' : 'muted'}>{plan.badge}</Badge>
                      </div>
                    )}

                    <div className="mb-6">
                      <div className="text-base font-bold text-white mb-1">{plan.name}</div>
                      <div className="text-xs text-edge-muted">{plan.description}</div>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-end gap-1.5">
                        <span className="text-4xl font-display font-bold text-white">€{price}</span>
                        <span className="text-sm text-edge-muted mb-1.5">/{annual ? 'yr' : 'mo'}</span>
                      </div>
                      {annual && (
                        <div className="text-xs text-edge-green mt-1">
                          Equivalent to €{(plan.price * 10 / 12).toFixed(2)}/mo
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 flex-1 mb-7">
                      {plan.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5">
                          <Check size={13} className={`mt-0.5 shrink-0 ${plan.highlighted ? 'text-edge-green' : 'text-edge-muted'}`} />
                          <span className="text-sm text-white/80">{f}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      variant={plan.highlighted ? 'primary' : 'secondary'}
                      size="lg"
                      className="w-full"
                      onClick={() => navigate('/onboarding')}
                    >
                      {plan.cta}
                      {plan.highlighted && <ChevronRight size={15} />}
                    </Button>

                    {plan.id === 'pro' && (
                      <p className="text-[11px] text-center text-edge-muted mt-3">
                        7-day free trial · No credit card
                      </p>
                    )}
                  </div>
                </FadeUp>
              )
            })}
          </div>

          {/* Trust row */}
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap justify-center gap-8 mb-20">
              {[
                { icon: Shield, text: '14-day money-back guarantee' },
                { icon: Zap,    text: 'Cancel anytime, no questions' },
                { icon: Clock,  text: 'Instant access on signup' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-edge-muted">
                  <Icon size={14} className="text-edge-green" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Full comparison table */}
          <FadeUp delay={0.1}>
            <div className="max-w-4xl mx-auto mb-20">
              <h2 className="font-display font-bold text-xl text-white text-center mb-8">Full feature comparison</h2>
              <div className="card rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/6">
                      <th className="text-left px-5 py-4 text-edge-muted font-medium">Feature</th>
                      {PRICING_PLANS.map(p => (
                        <th key={p.id} className={`px-4 py-4 text-center font-semibold ${p.highlighted ? 'text-edge-green' : 'text-white'}`}>
                          {p.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map((row, i) => (
                      <tr key={row.feature} className={`border-b border-white/4 ${i % 2 === 0 ? '' : 'bg-white/1'}`}>
                        <td className="px-5 py-3.5 text-edge-muted text-xs">{row.feature}</td>
                        <td className="px-4 py-3.5 text-center"><CellValue val={row.basic} /></td>
                        <td className={`px-4 py-3.5 text-center ${PRICING_PLANS[1].highlighted ? 'bg-edge-green/3' : ''}`}>
                          <CellValue val={row.pro} />
                        </td>
                        <td className="px-4 py-3.5 text-center"><CellValue val={row.elite} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeUp>

          {/* FAQ */}
          <FadeUp>
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-xl text-white text-center mb-8">Frequently asked questions</h2>
              <div>
                {FAQ_ITEMS.slice(0, 5).map((item, i) => (
                  <PricingFAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  )
}
