import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { cn } from '../../lib/utils'

const NAV_LINKS = [
  { label: 'Features',  href: '/#features' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Pricing',   href: '/pricing' },
]

export default function Navigation() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const handleAnchor = (href) => {
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      if (isLanding) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('/')
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300)
      }
    } else {
      navigate(href)
    }
    setMenuOpen(false)
  }

  return (
    <>
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'glass-nav' : 'bg-transparent',
      )}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="shrink-0">
              <Logo size="md" />
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => handleAnchor(href)}
                  className="nav-link px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-150"
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="nav-link"
              >
                Sign in
              </button>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/onboarding')}
              >
                Start Free Trial
                <ChevronRight size={14} />
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden p-2 rounded-lg text-edge-muted hover:text-white hover:bg-white/5 transition-all"
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 glass-nav border-t border-white/6 md:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => handleAnchor(href)}
                  className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-edge-muted hover:text-white hover:bg-white/5 transition-all"
                >
                  {label}
                </button>
              ))}
              <div className="pt-3 border-t border-white/6 space-y-2">
                <button
                  onClick={() => { navigate('/dashboard'); setMenuOpen(false) }}
                  className="w-full px-4 py-2.5 rounded-lg text-sm font-medium text-edge-muted hover:text-white hover:bg-white/5 transition-all"
                >
                  Sign in
                </button>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => { navigate('/onboarding'); setMenuOpen(false) }}
                >
                  Start Free Trial
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
