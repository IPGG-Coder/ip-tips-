import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, TrendingUp, Users, Zap, Target, BarChart2,
  Bell, Settings, HelpCircle, ChevronLeft, ChevronRight,
  Trophy, Shuffle, AlertCircle, Star
} from 'lucide-react'
import Logo from '../ui/Logo'
import { cn } from '../../lib/utils'
import Badge from '../ui/Badge'

const NAV_ITEMS = [
  { label: 'Overview',       icon: LayoutDashboard, href: '/dashboard',           section: 'main' },
  { label: 'Live Rank',      icon: TrendingUp,      href: '/dashboard#rank',      section: 'main' },
  { label: 'Transfers',      icon: Shuffle,         href: '/dashboard#transfers', section: 'main', badge: 'AI' },
  { label: 'Fixtures',       icon: BarChart2,       href: '/dashboard#fixtures',  section: 'main' },
  { label: 'Captaincy',      icon: Target,          href: '/dashboard#captain',   section: 'main' },
  { label: 'Differentials',  icon: Zap,             href: '/dashboard#diff',      section: 'analysis' },
  { label: 'Mini-Leagues',   icon: Trophy,          href: '/dashboard#leagues',   section: 'analysis' },
  { label: 'AI Insights',    icon: Star,            href: '/dashboard#insights',  section: 'analysis', badge: 'Pro' },
  { label: 'Alerts',         icon: Bell,            href: '/dashboard#alerts',    section: 'tools' },
  { label: 'Price Changes',  icon: AlertCircle,     href: '/dashboard#prices',    section: 'tools' },
]

const SECTION_LABELS = {
  main:     'Core',
  analysis: 'Intelligence',
  tools:    'Tools',
}

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation()

  const grouped = NAV_ITEMS.reduce((acc, item) => {
    if (!acc[item.section]) acc[item.section] = []
    acc[item.section].push(item)
    return acc
  }, {})

  return (
    <aside className={cn(
      'fixed top-0 left-0 h-screen flex flex-col bg-edge-surface border-r border-white/6 z-30 transition-all duration-300',
      collapsed ? 'w-16' : 'w-56',
    )}>
      {/* Logo */}
      <div className={cn('flex items-center h-16 border-b border-white/6 shrink-0', collapsed ? 'px-3 justify-center' : 'px-4')}>
        {collapsed ? (
          <svg width={26} height={26} viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#00C896" fillOpacity="0.12" />
            <path d="M10 22 L16 10 L22 22" stroke="#00C896" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="10" r="2" fill="#B8FF5C" />
          </svg>
        ) : (
          <Logo size="md" />
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto no-scrollbar py-4 px-2 space-y-5">
        {Object.entries(grouped).map(([section, items]) => (
          <div key={section}>
            {!collapsed && (
              <div className="px-2 mb-1.5">
                <span className="text-[10px] font-semibold text-edge-muted/50 uppercase tracking-widest">
                  {SECTION_LABELS[section]}
                </span>
              </div>
            )}
            <div className="space-y-0.5">
              {items.map(({ label, icon: Icon, href, badge }) => {
                const active = location.pathname === href.split('#')[0] && !href.includes('#')
                  || (href.includes('#') && location.pathname + location.hash === href)
                  || (href === '/dashboard' && location.pathname === '/dashboard')

                return (
                  <Link
                    key={label}
                    to={href}
                    className={cn(
                      'flex items-center rounded-lg transition-all duration-150 group',
                      collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2',
                      active
                        ? 'bg-edge-green/10 text-edge-green'
                        : 'text-edge-muted hover:text-white hover:bg-white/5',
                    )}
                    title={collapsed ? label : undefined}
                  >
                    <Icon size={16} className="shrink-0" />
                    {!collapsed && (
                      <span className="text-sm font-medium flex-1">{label}</span>
                    )}
                    {!collapsed && badge && (
                      <Badge variant={badge === 'AI' ? 'lime' : 'green'} className="text-[10px] py-0.5 px-1.5">
                        {badge}
                      </Badge>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/6 p-2 space-y-0.5">
        <Link
          to="/dashboard#settings"
          className={cn(
            'flex items-center rounded-lg text-edge-muted hover:text-white hover:bg-white/5 transition-all',
            collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2',
          )}
        >
          <Settings size={16} className="shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Settings</span>}
        </Link>
        <button
          onClick={onToggle}
          className={cn(
            'w-full flex items-center rounded-lg text-edge-muted hover:text-white hover:bg-white/5 transition-all',
            collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2',
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span className="text-sm font-medium">Collapse</span></>}
        </button>
      </div>
    </aside>
  )
}
