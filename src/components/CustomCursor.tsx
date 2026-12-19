import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

export function CustomCursor() {
  const isFinePointer = useIsFinePointer()
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState<string>('')
  const [isPressed, setIsPressed] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null
      const interactiveEl = target?.closest('a, button, input, textarea, [role="button"]')

      setLabel(cursorEl?.dataset.cursor ?? '')
      setIsInteractive(Boolean(cursorEl || interactiveEl))
    }

    const handleLeave = () => setVisible(false)
    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
    }
  }, [isFinePointer, reducedMotion, mouseX, mouseY, visible])

  if (!isFinePointer || reducedMotion || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: label ? 88 : isInteractive ? 40 : 28,
            height: label ? 32 : isInteractive ? 40 : 28,
            scale: isPressed ? 0.88 : 1,
            backgroundColor: label ? 'rgba(17, 19, 24, 0.92)' : 'rgba(37, 99, 235, 0)',
            borderColor: label
              ? 'rgba(37, 99, 235, 0.6)'
              : isInteractive
                ? 'rgba(37, 99, 235, 0.55)'
                : 'rgba(17, 19, 24, 0.22)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="flex items-center justify-center rounded-full border"
        >
          {label ? (
            <span className="font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
              {label}
            </span>
          ) : !isInteractive ? (
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  )
}
