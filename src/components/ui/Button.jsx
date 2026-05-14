import { cn } from '../../lib/utils'

const variants = {
  primary:   'bg-edge-green text-edge-dark font-semibold hover:brightness-110 active:scale-95',
  secondary: 'bg-white/5 text-white font-medium border border-white/10 hover:bg-white/8 hover:border-white/15 active:scale-95',
  ghost:     'text-edge-muted font-medium hover:text-white hover:bg-white/5 active:scale-95',
  danger:    'bg-edge-danger/10 text-edge-danger border border-edge-danger/20 hover:bg-edge-danger/15 active:scale-95',
  outline:   'border border-edge-green/40 text-edge-green font-medium hover:bg-edge-green/8 active:scale-95',
}

const sizes = {
  sm: 'text-xs px-3 py-1.5 rounded-md gap-1.5',
  md: 'text-sm px-4 py-2 rounded-lg gap-2',
  lg: 'text-sm px-5 py-2.5 rounded-lg gap-2',
  xl: 'text-base px-6 py-3 rounded-xl gap-2.5',
}

export default function Button({ children, variant = 'primary', size = 'md', className, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-all duration-150 select-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
