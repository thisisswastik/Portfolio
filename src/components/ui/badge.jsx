import { cn } from '../../lib/utils'

export function Badge({ className, children }) {
  return (
    <li
      className={cn(
        'rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/60',
        'transition-colors duration-300 group-hover/row:border-white/25 group-hover/row:text-bone',
        className,
      )}
    >
      {children}
    </li>
  )
}
