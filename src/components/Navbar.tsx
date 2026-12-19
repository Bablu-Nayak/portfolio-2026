import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
      if (window.scrollY < 180) {
        setActiveId('')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* Global reading progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-cobalt via-lavender to-cyan-accent"
      />

      <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'border-obsidian/10 bg-ivory/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(17,19,24,0.08)] backdrop-blur-xl sm:px-5'
              : 'border-obsidian/6 bg-ivory/65 px-4 py-3 backdrop-blur-md sm:px-6'
          }`}
        >
          {/* VBN Monogram */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            data-cursor="HOME"
            className="group flex items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-2"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian font-display text-xs font-bold tracking-wider text-ivory transition-transform duration-300 group-hover:scale-105">
              {PROFILE.monogram}
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border border-ivory bg-cyan-accent" />
            </span>
            <div className="hidden leading-tight sm:block">
              <div className="font-display text-sm font-semibold tracking-tight text-obsidian">
                {PROFILE.name}
              </div>
              <div className="font-mono text-[10px] tracking-wider text-slate-muted uppercase">
                IIT Madras · CSE
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-cobalt-deep' : 'text-slate-muted hover:text-obsidian'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cobalt/15 bg-cobalt/8"
                      />
                    )}
                    <span className="mr-1.5 font-mono text-[10px] opacity-60">{item.index}</span>
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePath}
              download="V_Bablu_Nayak_Resume.pdf"
              data-cursor="RESUME"
              className="hidden items-center gap-1.5 rounded-xl border border-obsidian/12 bg-white px-3.5 py-2 text-xs font-semibold text-obsidian shadow-xs transition-all hover:-translate-y-0.5 hover:border-cobalt/40 hover:text-cobalt sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact')
              }}
              className="hidden items-center gap-1 rounded-xl bg-obsidian px-3.5 py-2 text-xs font-semibold text-ivory transition-all hover:bg-cobalt sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-obsidian/10 bg-white text-obsidian transition-colors hover:border-cobalt/40 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-obsidian/35 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between border-l border-obsidian/10 bg-ivory p-6 pt-24 shadow-2xl"
            >
              <div>
                <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-slate-muted uppercase">
                  Navigation Index
                </p>
                <ul className="space-y-2">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.045 }}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                          activeId === item.id
                            ? 'border-cobalt/30 bg-cobalt/8 text-cobalt-deep'
                            : 'border-obsidian/8 bg-white text-obsidian hover:border-cobalt/25'
                        }`}
                      >
                        <span className="font-display text-lg font-semibold">{item.label}</span>
                        <span className="font-mono text-xs text-slate-muted">{item.index}</span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-obsidian/10 pt-5">
                <a
                  href={PROFILE.resumePath}
                  download="V_Bablu_Nayak_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cobalt px-5 py-3.5 text-sm font-semibold text-white shadow-md"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
                <div className="flex items-center justify-between text-xs text-slate-muted">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-cobalt">
                    GitHub ↗
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-cobalt">
                    LinkedIn ↗
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-cobalt">
                    Email ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
