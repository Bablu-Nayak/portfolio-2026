import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { BookOpen, Compass, Cpu, GraduationCap, Layers, MapPin, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { ABOUT_CONTENT, COURSEWORK_GROUPS, PROFILE } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [activeLayerId, setActiveLayerId] = useState(ABOUT_CONTENT.stackLayers[0].id)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [32, -32])
  const floatingCardY = useTransform(scrollYProgress, [0, 1], [-22, 26])

  const activeLayer =
    ABOUT_CONTENT.stackLayers.find((layer) => layer.id === activeLayerId) ??
    ABOUT_CONTENT.stackLayers[0]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-obsidian/8 bg-ivory-soft/65 py-24 sm:py-32"
    >
      {/* Subtle architectural gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[-8%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Eyebrow & Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cobalt uppercase">
              <span>01 // Profile &amp; Foundations</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/10 bg-white px-3.5 py-1.5 font-medium text-obsidian">
              <GraduationCap className="h-3.5 w-3.5 text-cobalt" />
              {PROFILE.institution} · {PROFILE.academicYear}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/10 bg-white px-3.5 py-1.5 font-medium text-obsidian">
              <MapPin className="h-3.5 w-3.5 text-lavender" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Editorial Split + Diagonal Parallax Visual */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative + Interactive Abstraction Stack */}
          <div className="space-y-8 lg:col-span-6">
            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, x: -16 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              className="text-base leading-relaxed text-graphite sm:text-lg sm:leading-relaxed"
            >
              {ABOUT_CONTENT.paragraph}
            </motion.p>

            {/* Interactive Abstraction Stack Explorer */}
            <div className="rounded-3xl border border-obsidian/10 bg-white p-5 shadow-[0_18px_50px_rgba(17,19,24,0.06)] sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-muted uppercase">
                  <Layers className="h-3.5 w-3.5 text-cobalt" />
                  <span>Computing Stack Perspective</span>
                </div>
                <span className="font-mono text-[10px] text-slate-muted">Click layer to inspect</span>
              </div>

              {/* Layer Switcher Tabs */}
              <div className="mb-5 grid grid-cols-3 gap-2 rounded-2xl bg-ivory-soft p-1.5">
                {ABOUT_CONTENT.stackLayers.map((layer, idx) => {
                  const selected = layer.id === activeLayerId
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`relative rounded-xl px-3 py-2.5 text-left transition-colors ${
                        selected ? 'text-obsidian' : 'text-slate-muted hover:text-obsidian'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="about-layer-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10 block font-mono text-[10px] font-semibold text-cobalt">
                        0{idx + 1}
                      </span>
                      <span className="relative z-10 block text-xs font-semibold capitalize">
                        {layer.id}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Active Layer Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-3"
                >
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-cobalt">
                    {activeLayer.code}
                  </div>
                  <h3 className="font-display text-xl font-bold text-obsidian">
                    {activeLayer.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-muted">{activeLayer.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeLayer.pillars.map((pillar) => (
                      <span
                        key={pillar}
                        className="rounded-lg border border-obsidian/10 bg-ivory px-2.5 py-1 font-mono text-[11px] font-medium text-graphite"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Technical Interests Matrix */}
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-muted uppercase">
                <Compass className="h-3.5 w-3.5 text-lavender" />
                <span>Core Focus &amp; Interests</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-2 rounded-xl border border-obsidian/10 bg-white px-3.5 py-2 text-xs font-medium text-obsidian transition-all hover:-translate-y-0.5 hover:border-cobalt/35 hover:text-cobalt-deep"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cobalt to-cyan-accent" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Layered Glass Visual + Verified Factual Snapshot Cards */}
          <div className="space-y-6 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-obsidian/10 bg-white p-3 shadow-[0_24px_60px_rgba(17,19,24,0.08)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ivory">
                <motion.img
                  style={reducedMotion ? undefined : { y: imageParallaxY, scale: 1.07 }}
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  className="h-full w-full object-cover"
                />

                {/* Subtle editorial overlay tag */}
                <motion.div
                  style={reducedMotion ? undefined : { y: floatingCardY }}
                  className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl border border-obsidian/10 bg-white/88 px-4 py-3 backdrop-blur-md sm:left-auto sm:min-w-[310px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-display text-xs font-bold text-obsidian">
                        {PROFILE.degree}
                      </div>
                      <div className="font-mono text-[10px] text-slate-muted">
                        {PROFILE.institution} · {PROFILE.academicYear}
                      </div>
                    </div>
                  </div>
                  <Sparkles className="h-4 w-4 shrink-0 text-lavender" />
                </motion.div>
              </div>
            </div>

            {/* Genuine Verified Facts Bento (No CGPA, No Fabricated Stats) */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              {ABOUT_CONTENT.facts.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl border border-obsidian/10 bg-white p-4 transition-all hover:border-cobalt/35 hover:shadow-md"
                >
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-muted uppercase">
                    {fact.label}
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-obsidian transition-colors group-hover:text-cobalt-deep">
                    {fact.value}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">{fact.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Relevant Coursework Matrix */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-[28px] border border-obsidian/10 bg-white p-6 shadow-[0_18px_50px_rgba(17,19,24,0.05)] sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                <BookOpen className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-obsidian">
                  Relevant Computer Science &amp; Mathematics Coursework
                </h3>
                <p className="text-xs text-slate-muted">
                  Core undergraduate foundations completed at IIT Madras
                </p>
              </div>
            </div>
            <span className="rounded-full border border-obsidian/10 bg-ivory px-3 py-1 font-mono text-[10px] font-semibold text-slate-muted uppercase">
              Academic Foundation
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {COURSEWORK_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-obsidian/8 bg-ivory/70 p-4"
              >
                <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-cobalt-deep uppercase">
                  {group.label}
                </div>
                <ul className="space-y-1.5">
                  {group.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2 text-xs text-graphite">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cobalt" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
