import { animate, motion, useInView } from 'framer-motion'
import { ArrowUpRight, Award, BadgeCheck, Code2, Sparkles, Trophy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

function AnimatedMetric({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number
  prefix?: string
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reducedMotion = usePrefersReducedMotion()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, value, reducedMotion])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

const ACCENT_STYLES: Record<
  AchievementItem['accent'],
  { border: string; badge: string; glow: string; iconBg: string }
> = {
  cobalt: {
    border: 'hover:border-cobalt/45',
    badge: 'border-cobalt/25 bg-cobalt/8 text-cobalt-deep',
    glow: 'from-cobalt/14 via-transparent to-transparent',
    iconBg: 'bg-cobalt/10 text-cobalt',
  },
  cyan: {
    border: 'hover:border-cyan-500/45',
    badge: 'border-cyan-500/25 bg-cyan-50 text-cyan-800',
    glow: 'from-cyan-400/14 via-transparent to-transparent',
    iconBg: 'bg-cyan-500/12 text-cyan-700',
  },
  lavender: {
    border: 'hover:border-lavender/45',
    badge: 'border-lavender/25 bg-lavender-soft text-violet-800',
    glow: 'from-lavender/15 via-transparent to-transparent',
    iconBg: 'bg-lavender-soft text-violet-700',
  },
  graphite: {
    border: 'hover:border-obsidian/35',
    badge: 'border-obsidian/15 bg-ivory-soft text-obsidian',
    glow: 'from-obsidian/8 via-transparent to-transparent',
    iconBg: 'bg-obsidian text-ivory',
  },
}

export function AchievementsSection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-cobalt uppercase">
              04 // Verified Milestones
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-5xl">
              Achievements &amp; Recognition.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-muted sm:text-base">
            Entrance exam Category Ranks, Codeforces Specialist rating &amp; Round 1093 global
            standing, and applied AI certification.
          </p>
        </div>

        {/* Horizontal Kinetic Achievement Tiles */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const style = ACCENT_STYLES[item.accent]
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 24, rotateX: 8 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-obsidian/10 bg-white p-5 shadow-[0_14px_42px_rgba(17,19,24,0.06)] transition-all ${style.border}`}
              >
                {/* Hover Radial Accent Wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${style.glow}`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}
                    >
                      {item.id.startsWith('jee') && <Award className="h-5 w-5" />}
                      {item.id === 'codeforces' && <Code2 className="h-5 w-5" />}
                      {item.id === 'cf-round' && <Trophy className="h-5 w-5" />}
                      {item.id === 'be10x' && <BadgeCheck className="h-5 w-5" />}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase ${style.badge}`}
                    >
                      {item.badgeText}
                    </span>
                  </div>

                  {/* Animated Metric Hero */}
                  <div className="mt-6">
                    <div className="font-mono text-[10px] tracking-wider text-slate-muted uppercase">
                      {item.title}
                    </div>
                    <div className="mt-1.5 font-display text-2xl font-bold tracking-tight text-obsidian sm:text-[1.7rem]">
                      {item.id === 'be10x' ? (
                        <span className="inline-flex items-center gap-1.5 text-2xl">
                          <Sparkles className="h-5 w-5 text-cobalt" />
                          Certified
                        </span>
                      ) : (
                        <AnimatedMetric
                          value={item.metricValue}
                          prefix={item.metricPrefix}
                          suffix={item.metricSuffix}
                        />
                      )}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-cobalt-deep">{item.subtitle}</div>
                  </div>
                </div>

                <div className="relative z-10 mt-5 border-t border-obsidian/8 pt-3.5">
                  <p className="text-xs leading-relaxed text-slate-muted">{item.note}</p>
                  {item.linkUrl && item.linkLabel && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cobalt-deep hover:underline"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
