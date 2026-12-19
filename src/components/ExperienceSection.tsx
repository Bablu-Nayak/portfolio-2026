import { motion } from 'framer-motion'
import {
  Activity,
  Briefcase,
  CalendarClock,
  Compass,
  Languages,
  Puzzle,
  Trophy,
} from 'lucide-react'
import { PERSONAL_INTERESTS_RESUME, PROFILE } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

export function ExperienceSection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-obsidian/8 bg-ivory-soft/60 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-[-10%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-cobalt uppercase">
              03 // Trajectory &amp; Life Outside Code
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-5xl">
              Experience &amp; Personal Interests.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-muted sm:text-base">
            Upcoming software engineering internship paired with athletics, analytical puzzles,
            and multilingual life at IIT Madras.
          </p>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          {/* SUBSECTION 1: PROFESSIONAL EXPERIENCE (INCOMING INTERNSHIP) */}
          <div className="flex flex-col lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-muted uppercase">
              <Briefcase className="h-3.5 w-3.5 text-cobalt" />
              <span>Professional Experience · Upcoming</span>
            </div>

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] border border-cobalt/25 bg-white p-6 shadow-[0_20px_60px_rgba(37,99,235,0.09)] sm:p-8"
            >
              {/* Top Cobalt Glow Strip */}
              <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-cobalt via-lavender to-cyan-accent" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/25 bg-cobalt/8 px-3 py-1 font-mono text-[11px] font-semibold text-cobalt-deep">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
                    </span>
                    {PROFILE.incomingRole.status}
                  </span>
                  <CalendarClock className="h-4 w-4 text-cobalt" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
                  {PROFILE.incomingRole.company}
                </h3>
                <p className="mt-1.5 text-base font-semibold text-cobalt-deep">
                  {PROFILE.incomingRole.role}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-muted">
                  {PROFILE.incomingRole.note}
                </p>
              </div>

              {/* Engineering Readiness Focus Tags */}
              <div className="mt-6 border-t border-obsidian/8 pt-5">
                <div className="mb-2.5 font-mono text-[10px] font-semibold tracking-wider text-slate-muted uppercase">
                  Core Preparation Domains
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Software Engineering', 'Systems Foundations', 'Problem Solving'].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-obsidian/10 bg-ivory px-2.5 py-1 font-mono text-[11px] text-graphite"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* SUBSECTION 2: PERSONAL INTERESTS & EXTRACURRICULARS */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-muted uppercase">
              <Compass className="h-3.5 w-3.5 text-lavender" />
              <span>Interests &amp; Extra Curriculars</span>
            </div>

            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              {PERSONAL_INTERESTS_RESUME.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  className="group flex flex-col justify-between rounded-[24px] border border-obsidian/10 bg-white p-5 shadow-[0_12px_36px_rgba(17,19,24,0.05)] transition-all hover:border-cobalt/35 hover:shadow-[0_18px_46px_rgba(17,19,24,0.08)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-soft text-violet-700 transition-transform duration-300 group-hover:scale-105">
                        {item.id === 'nso-fitness' && <Activity className="h-5 w-5" />}
                        {item.id === 'sports' && <Trophy className="h-5 w-5" />}
                        {item.id === 'puzzles' && <Puzzle className="h-5 w-5" />}
                        {item.id === 'languages' && <Languages className="h-5 w-5" />}
                      </div>
                      <span className="rounded-full border border-obsidian/10 bg-ivory px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-muted uppercase">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-obsidian transition-colors group-hover:text-cobalt-deep">
                      {item.title}
                    </h3>
                    <div className="font-mono text-[11px] font-semibold text-cobalt-deep">
                      {item.subtitle}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-obsidian/8 pt-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-obsidian/8 bg-ivory-soft px-2 py-0.5 font-mono text-[10px] font-medium text-graphite"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
