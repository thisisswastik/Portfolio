import { cn } from '../../lib/utils'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50'

const variants = {
  solid: 'bg-bone text-ink hover:bg-ember hover:text-ink',
  outline: 'border border-white/20 text-bone hover:border-bone',
  quiet: 'text-mute hover:text-bone',
}

const sizes = {
  sm: 'h-9 px-4 font-mono text-[11px] uppercase tracking-[0.08em]',
  md: 'h-12 px-6',
}

export function Button({ as: Comp = 'a', variant = 'outline', size = 'md', className, ...props }) {
  return <Comp className={cn(base, variants[variant], sizes[size], className)} {...props} />
}
