import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'
import { useRef } from 'react'
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

interface MagneticWrapperProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function MagneticWrapper({ children, className = '', strength = 0.22 }: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isFinePointer = useIsFinePointer()
  const reducedMotion = usePrefersReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 320, damping: 20 })
  const springY = useSpring(y, { stiffness: 320, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength
    x.set(offsetX)
    y.set(offsetY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
