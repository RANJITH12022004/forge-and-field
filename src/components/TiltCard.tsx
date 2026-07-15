import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { ReactNode, MouseEvent } from 'react'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMedia'

type TiltCardProps = {
  children: ReactNode
  className?: string
  maxTilt?: number
  featured?: boolean
}

const spring = { stiffness: 200, damping: 24, mass: 0.5 }

export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  featured = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isDesktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const [tapped, setTapped] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, spring)
  const sy = useSpring(my, spring)
  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt])

  const onMove = (e: MouseEvent) => {
    if (!isDesktop || reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(px)
    my.set(py)
  }

  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const onTap = () => {
    if (isDesktop || reduced) return
    setTapped((v) => !v)
  }

  return (
    <div className="[perspective:1000px]" style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onTap}
        style={
          isDesktop && !reduced
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        animate={
          !isDesktop && !reduced
            ? { scale: tapped ? 1.02 : 1, y: tapped ? -4 : 0 }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className={`relative border transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          featured
            ? 'border-pure-white/15 hover:border-racing-red'
            : 'border-pure-white/10 hover:border-racing-red/80'
        } ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}
