import { useState } from 'react'
import { Bell, Search, ChevronDown, RefreshCw } from 'lucide-react'
import Sidebar from './Sidebar'
import { cn } from '../../lib/utils'
import { MOCK_MANAGER } from '../../data/mock'
import { formatRank } from '../../lib/utils'
import Badge from '../ui/Badge'

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const mgr = MOCK_MANAGER

  return (
    <div className="min-h-screen bg-edge-dark flex">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />

      <div className={cn('flex-1 flex flex-col min-w-0 transition-all duration-300', collapsed ? 'ml-16' : 'ml-56')}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 h-14 glass-nav flex items-center px-4 lg:px-6 gap-4">
          {/* GW badge + live indicator */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="live-dot" />
              <span className="text-xs font-semibold text-white">GW{mgr.gameweek}</span>
              <span className="text-xs text-edge-muted">Live</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-xs text-edge-muted hidden sm:block">
              <span className="text-white font-medium">{mgr.livePoints}</span> pts •{' '}
              Rank <span className="text-white font-medium">{formatRank(mgr.overallRank)}</span>
            </span>
          </div>

          <div className="flex-1" />

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-3 py-1.5 w-56">
            <Search size={13} className="text-edge-muted shrink-0" />
            <input
              type="text"
              placeholder="Search players…"
              className="bg-transparent text-sm text-white placeholder:text-edge-muted/60 outline-none w-full"
            />
          </div>

          {/* Refresh */}
          <button className="p-2 rounded-lg text-edge-muted hover:text-white hover:bg-white/5 transition-all">
            <RefreshCw size={15} />
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-edge-muted hover:text-white hover:bg-white/5 transition-all">
            <Bell size={15} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-edge-green" />
          </button>

          {/* Team switcher */}
          <button className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-3 py-1.5 hover:bg-white/8 transition-all">
            <div className="w-5 h-5 rounded-md bg-edge-green/20 flex items-center justify-center">
              <span className="text-[9px] font-bold text-edge-green">JT</span>
            </div>
            <span className="text-xs font-medium text-white max-w-[90px] truncate">{mgr.teamName}</span>
            <ChevronDown size={12} className="text-edge-muted" />
          </button>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
