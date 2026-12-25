import { motion, useReducedMotion } from 'framer-motion'

/**
 * One shared entrance animation so nothing on the page pops in differently.
 */
export function Reveal({ as = 'div', delay = 0, y = 18, className, children, ...rest }) {
  const reduced = useReducedMotion()
  const Comp = motion[as] || motion.div

  if (reduced) {
    return (
      <Comp className={className} {...rest}>
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
