import { cn } from '../../lib/utils'

export default function Logo({ size = 'md', className }) {
  const sizes = {
    sm: { icon: 20, textClass: 'text-sm' },
    md: { icon: 26, textClass: 'text-base' },
    lg: { icon: 32, textClass: 'text-xl' },
  }
  const { icon, textClass } = sizes[size] || sizes.md

  return (
    <div className={cn('flex items-center gap-2.5 select-none', className)}>
      <svg width={icon} height={icon} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#00C896" fillOpacity="0.12" />
        <path d="M10 22 L16 10 L22 22" stroke="#00C896" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.5 18 L19.5 18" stroke="#00C896" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="10" r="2" fill="#B8FF5C" />
      </svg>
      <span className={cn('font-display font-bold tracking-tight text-white', textClass)}>
        IP <span className="text-edge-green">FPL</span> Edge
      </span>
    </div>
  )
}
