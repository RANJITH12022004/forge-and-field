import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { ReactNode, MouseEvent, AnchorHTMLAttributes } from 'react'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMedia'

type MagneticButtonProps = {
  children: ReactNode
  href?: string
  onClick?: AnchorHTMLAttributes<HTMLAnchorElement>['onClick']
  variant?: 'primary' | 'secondary' | 'ghost-red'
  className?: string
  type?: 'button' | 'submit'
}

const spring = { stiffness: 280, damping: 22, mass: 0.6 }

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const isDesktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  const onMove = (e: MouseEvent) => {
    if (!isDesktop || reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * 0.3)
    y.set(dy * 0.3)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const variants = {
    primary:
      'bg-racing-red text-pure-white hover:scale-105 border border-racing-red',
    secondary:
      'bg-transparent text-pure-white border border-pure-white hover:bg-pure-white hover:text-obsidian',
    'ghost-red':
      'bg-transparent text-racing-red border border-racing-red hover:bg-racing-red hover:text-pure-white',
  } as const

  const classes = `inline-flex items-center justify-center gap-3 px-8 py-4 font-mono-label font-bold transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        style={{ x: sx, y: sy }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={classes}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={classes}
    >
      {children}
    </motion.button>
  )
}
