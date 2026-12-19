import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

interface PreloaderProps {
  onComplete?: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false)
      onComplete?.()
      return
    }
    const timer = window.setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 850)
    return () => window.clearTimeout(timer)
  }, [reducedMotion, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111318] text-[#fbfbf8]"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.svg
              width="72"
              height="72"
              viewBox="0 0 64 64"
              fill="none"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <rect
                x="4"
                y="4"
                width="56"
                height="56"
                rx="14"
                stroke="#2563EB"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <motion.path
                d="M14 21L22.5 43L31 21"
                stroke="#FBFBF8"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <motion.path
                d="M35 43V21H42.5C45.8 21 48 22.8 48 25.8C48 28.1 46.6 29.7 44.3 30.4C47.1 31.1 49 33 49 36.2C49 40.3 46.2 43 42 43H35Z"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              />
              <motion.circle
                cx="50"
                cy="14"
                r="3.2"
                fill="#06B6D4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.35, type: 'spring' }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-slate-400 uppercase"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>V Bablu Nayak · IIT Madras</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
