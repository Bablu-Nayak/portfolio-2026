import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'

export function Footer() {
  const { scrollYProgress } = useScroll()
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [progressPct, setProgressPct] = useState(0)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(now)
        )
      } catch {
        setIstTime('')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setProgressPct(Math.round(v * 100))
      setShowTopBtn(v > 0.14)
    })
  }, [scrollYProgress])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="border-t border-obsidian/10 bg-ivory-soft/80 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian font-display text-sm font-bold tracking-wider text-ivory">
                {PROFILE.monogram}
              </div>
              <div>
                <div className="font-display text-base font-bold text-obsidian">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-xs text-slate-muted">
                  {PROFILE.degree} · {PROFILE.institution}
                </div>
              </div>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="text-xs font-medium text-slate-muted transition-colors hover:text-cobalt"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-obsidian/8 pt-6 text-xs text-slate-muted sm:flex-row sm:items-center">
            <div>
              © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript, Tailwind
              CSS, Framer Motion &amp; Three.js.
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px]">
              <span>{PROFILE.location}</span>
              {istTime && <span>IST {istTime}</span>}
            </div>
          </div>
        </div>
      </footer>

      {/* Back-to-Top Circular Scroll Progress Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="TOP"
            className="fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-obsidian/15 bg-white/90 text-obsidian shadow-[0_12px_30px_rgba(17,19,24,0.14)] backdrop-blur-md transition-colors hover:border-cobalt hover:text-cobalt sm:right-7 sm:bottom-7"
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="rgba(17,19,24,0.08)"
                strokeWidth="2"
              />
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray={131.95}
                strokeDashoffset={131.95 - (131.95 * progressPct) / 100}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
