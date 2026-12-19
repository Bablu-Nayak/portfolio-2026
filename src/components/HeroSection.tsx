import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Cpu, Download, Sparkles } from 'lucide-react'
import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { HERO_CONTENT, PROFILE } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { MagneticWrapper } from './MagneticButton'

const HeroArchitecture3D = lazy(() =>
  import('./HeroArchitecture3D').then((m) => ({ default: m.HeroArchitecture3D }))
)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [scrollVal, setScrollVal] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const viewportY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setScrollVal(v))
  }, [scrollYProgress])

  const prefixWords = ["Hey,", "I'm", "V"]

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-12"
    >
      {/* Atmospheric light-first gradient field & blueprint texture */}
      <div className="bg-blueprint-light pointer-events-none absolute inset-0 -z-20 opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),rgba(37,99,235,0.08)_45%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-120px] -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.14),rgba(37,99,235,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Copy Column */}
          <motion.div
            style={reducedMotion ? undefined : { opacity: copyOpacity }}
            className="min-w-0 w-full lg:col-span-6"
          >
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-cobalt/20 bg-white/85 px-3 py-1.5 shadow-xs backdrop-blur-sm sm:gap-2.5 sm:px-3.5"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-accent opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cobalt" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-wide text-graphite sm:text-[11px]">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Staggered Kinetic Headline */}
            <h1 className="font-display text-[2.15rem] leading-[1.08] font-bold tracking-tight text-obsidian sm:text-5xl lg:text-[3.4rem]">
              <span className="block">
                {prefixWords.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
                    <motion.span
                      initial={reducedMotion ? { y: 0 } : { y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.12 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={reducedMotion ? { y: 0 } : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.29,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block bg-gradient-to-r from-cobalt-deep via-cobalt to-lavender bg-clip-text text-transparent"
                  >
                    Bablu Nayak.
                  </motion.span>
                </span>
              </span>
              <motion.span
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42 }}
                className="mt-2.5 block text-xl font-semibold tracking-tight text-graphite sm:text-3xl"
              >
                {HERO_CONTENT.headline}
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-muted sm:text-lg"
            >
              {HERO_CONTENT.tagline}
            </motion.p>

            {/* Primary Calls to Action */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  data-cursor="EXPLORE"
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] transition-all hover:bg-cobalt-deep hover:shadow-[0_14px_34px_rgba(37,99,235,0.38)]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={PROFILE.resumePath}
                  download="V_Bablu_Nayak_Resume.pdf"
                  data-cursor="PDF"
                  className="group inline-flex items-center gap-2.5 rounded-2xl border border-obsidian/14 bg-white px-6 py-3.5 text-sm font-semibold text-obsidian shadow-xs transition-all hover:border-cobalt/40 hover:text-cobalt"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Verified Profile Snapshot Pills */}
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-obsidian/10 pt-6"
            >
              <div className="inline-flex items-center gap-2 rounded-xl border border-cobalt/20 bg-cobalt/6 px-3 py-1.5 text-xs font-medium text-cobalt-deep">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Incoming SWE Intern · Toast Tab Pvt Ltd</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl border border-obsidian/10 bg-white px-3 py-1.5 font-mono text-xs text-graphite">
                <Cpu className="h-3.5 w-3.5 text-lavender" />
                <span>B.Tech CSE · {PROFILE.academicYear}</span>
              </div>

              <div className="flex items-center gap-1.5 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-obsidian/10 bg-white text-graphite transition-colors hover:border-cobalt/40 hover:text-cobalt"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-obsidian/10 bg-white text-graphite transition-colors hover:border-cobalt/40 hover:text-cobalt"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Framed Interactive 3D Digital Architecture Viewport (Editorial Frame) */}
          <motion.div
            style={reducedMotion ? undefined : { y: viewportY }}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 w-full lg:col-span-6"
          >
            <div className="relative w-full rounded-[24px] border border-obsidian/12 bg-white p-2 shadow-[0_30px_80px_rgba(17,19,24,0.12)] sm:rounded-[28px] sm:p-3.5">
              {/* Outer Editorial Frame Header */}
              <div className="mb-2 flex items-center justify-between px-2 font-mono text-[9px] tracking-widest text-slate-muted uppercase sm:mb-2.5 sm:text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cobalt" />
                  <span>SYSTEMS · HARDWARE · AI</span>
                </div>
                <span className="hidden sm:inline">INTERACTIVE 3D VIEWPORT</span>
              </div>

              {/* Contrasting Obsidian 3D Canvas Window */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] bg-[#0B0E17] sm:h-[440px] sm:rounded-[20px] lg:h-[480px]">
                <Suspense
                  fallback={
                    <img
                      src="/images/hero-architecture.webp"
                      alt="3D architectural sculpture representing hardware, software, and AI"
                      className="h-full w-full object-cover"
                    />
                  }
                >
                  <HeroArchitecture3D scrollProgress={scrollVal} />
                </Suspense>

                {/* Subtle inner circuit grid overlay */}
                <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-45" />

                {/* Floating Code Fragments HUD */}
                <div className="pointer-events-none absolute top-4 left-4 hidden flex-col gap-1.5 sm:flex">
                  {HERO_CONTENT.codeFragments.slice(0, 2).map((code, i) => (
                    <motion.span
                      key={code}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.12 }}
                      className="inline-block rounded-lg border border-white/10 bg-[#111522]/75 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur-md"
                    >
                      {code}
                    </motion.span>
                  ))}
                </div>

                <div className="pointer-events-none absolute right-4 bottom-4 hidden flex-col items-end gap-1.5 sm:flex">
                  {HERO_CONTENT.codeFragments.slice(2).map((code, i) => (
                    <motion.span
                      key={code}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.95 + i * 0.12 }}
                      className="inline-block rounded-lg border border-white/10 bg-[#111522]/75 px-2.5 py-1 font-mono text-[10px] text-blue-300 backdrop-blur-md"
                    >
                      {code}
                    </motion.span>
                  ))}
                </div>

                {/* Bottom-left interaction prompt */}
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/12 bg-black/45 px-3 py-1 font-mono text-[10px] tracking-wider text-slate-300 backdrop-blur-md">
                  Move cursor or drag to orbit
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-10 flex justify-center lg:mt-12"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-white/80 px-4 py-2 font-mono text-[11px] tracking-wider text-slate-muted uppercase backdrop-blur-sm transition-colors hover:border-cobalt/35 hover:text-cobalt"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
