import { cn } from '../../lib/utils'

const variants = {
  green:   'bg-edge-green/10 text-edge-green border border-edge-green/20',
  lime:    'bg-edge-lime/10 text-edge-lime border border-edge-lime/20',
  danger:  'bg-edge-danger/10 text-edge-danger border border-edge-danger/20',
  warning: 'bg-edge-warning/10 text-edge-warning border border-edge-warning/20',
  success: 'bg-edge-success/10 text-edge-success border border-edge-success/20',
  muted:   'bg-white/5 text-edge-muted border border-white/8',
  surface: 'bg-edge-surface text-edge-muted border border-white/8',
}

export default function Badge({ children, variant = 'muted', className, dot }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full',
      variants[variant],
      className,
    )}>
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          variant === 'green' ? 'bg-edge-green' : '',
          variant === 'danger' ? 'bg-edge-danger' : '',
          variant === 'warning' ? 'bg-edge-warning' : '',
          variant === 'success' ? 'bg-edge-success' : '',
          variant === 'lime' ? 'bg-edge-lime' : '',
        )} />
      )}
      {children}
    </span>
  )
}
