import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import {
  DOCUCHAT_PIPELINE,
  INDEPENDENT_BUILDS,
  NAND_LAYERS,
  PROJECTS,
  RISCV_STAGES,
} from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'
import { GitHubIcon } from './BrandIcons'
import { MagneticWrapper } from './MagneticButton'

export function ProjectsSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [activeDocuStage, setActiveDocuStage] = useState(0)
  const [activeNandLayer, setActiveNandLayer] = useState(0)
  const [activeRiscvStage, setActiveRiscvStage] = useState(2)
  const [forwardingEnabled, setForwardingEnabled] = useState(true)

  const docuchat = PROJECTS[0]
  const nand2tetris = PROJECTS[1]
  const riscv = PROJECTS[2]

  const currentDocu = DOCUCHAT_PIPELINE[activeDocuStage]
  const currentNand = NAND_LAYERS[activeNandLayer]
  const currentRiscv = RISCV_STAGES[activeRiscvStage]

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-cobalt uppercase">
              02 // Engineering Showcase
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-5xl">
              Featured Systems &amp; Projects.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-muted sm:text-base">
            Each project carries its own architectural identity — from Retrieval-Augmented Generation
            to building a computer from NAND gates and exploring RISC-V pipelines.
          </p>
        </div>

        <div className="space-y-12">
          {/* ================================================================
              PROJECT 1: DOCUCHAT AI — Neural & Interactive RAG Pipeline Showcase
             ================================================================ */}
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[32px] border border-obsidian/12 bg-white shadow-[0_24px_70px_rgba(17,19,24,0.08)]"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left Info + Features */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <span className="rounded-lg bg-cobalt/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cobalt-deep">
                      PROJECT {docuchat.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {docuchat.badge}
                    </span>
                    <span className="font-mono text-[11px] text-slate-muted">
                      {docuchat.period}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
                    {docuchat.title}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-cobalt-deep">{docuchat.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-muted sm:text-base">
                    {docuchat.description}
                  </p>

                  {/* Key Technical Highlights */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {docuchat.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-obsidian/8 bg-ivory/75 p-2.5 text-xs leading-snug text-graphite"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {docuchat.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-obsidian/10 bg-ivory-soft px-2.5 py-1 font-mono text-[11px] font-medium text-obsidian transition-colors hover:border-cobalt/40 hover:text-cobalt"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-obsidian/8 pt-6">
                  {docuchat.liveUrl && (
                    <MagneticWrapper>
                      <a
                        href={docuchat.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="LIVE APP"
                        className="inline-flex items-center gap-2 rounded-xl bg-cobalt px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-cobalt-deep"
                      >
                        <span>Launch Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </MagneticWrapper>
                  )}
                  {docuchat.githubUrl && (
                    <a
                      href={docuchat.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="GITHUB"
                      className="inline-flex items-center gap-2 rounded-xl border border-obsidian/14 bg-white px-4 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:border-cobalt/40 hover:text-cobalt"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Visual: Neural 3D Artwork + Interactive RAG Pipeline Explorer */}
              <div className="relative flex flex-col justify-between bg-[#0B1020] p-5 text-white sm:p-7 lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#070B16]">
                  <img
                    src={docuchat.image}
                    alt={docuchat.imageAlt}
                    className="h-52 w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105 sm:h-60"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Interactive RAG Pipeline Flow
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-violet-400/30 bg-violet-500/20 px-2.5 py-1 font-mono text-[10px] text-violet-200 backdrop-blur-md">
                      <ShieldCheck className="h-3 w-3" />
                      Hallucination Guardrails
                    </span>
                  </div>
                </div>

                {/* Interactive Pipeline Stepper */}
                <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md">
                  <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DOCUCHAT_PIPELINE.map((stage, idx) => {
                      const active = idx === activeDocuStage
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setActiveDocuStage(idx)}
                          className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                            active
                              ? 'border-cyan-400/60 bg-cobalt/25 text-white'
                              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="font-mono text-[10px] text-cyan-300">{stage.step}</div>
                          <div className="mt-0.5 text-xs font-semibold">{stage.title}</div>
                        </button>
                      )
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentDocu.id}
                      initial={reducedMotion ? undefined : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border border-white/10 bg-[#070B16]/85 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-300">
                          {activeDocuStage === 0 && <FileText className="h-3.5 w-3.5" />}
                          {activeDocuStage === 1 && <Layers className="h-3.5 w-3.5" />}
                          {activeDocuStage === 2 && <Database className="h-3.5 w-3.5" />}
                          {activeDocuStage === 3 && <ShieldCheck className="h-3.5 w-3.5" />}
                          {currentDocu.tool}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          STAGE {currentDocu.step} / 04
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {currentDocu.summary}
                      </p>
                      <div className="mt-2.5 rounded-lg border border-cyan-400/20 bg-cyan-950/30 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200">
                        &gt; {currentDocu.sampleOutput}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ================================================================
              PROJECT 2: NAND2TETRIS — Contrasting Dark Silicon Exploded-View Showcase
             ================================================================ */}
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[32px] border border-obsidian bg-[#0E121B] text-ivory shadow-[0_28px_80px_rgba(11,14,23,0.28)]"
          >
            <div className="bg-blueprint-dark grid lg:grid-cols-12">
              {/* Left Visual: Silicon Hardware Artwork + Exploded Interactive Stack */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-black/50">
                  <img
                    src={nand2tetris.image}
                    alt={nand2tetris.imageAlt}
                    className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-64"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E121B] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-[#0B1020]/80 px-3 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur-md">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>EXPLODED ARCHITECTURE · NAND TO HACK COMPUTER</span>
                  </div>
                </div>

                {/* Interactive Exploded Layer Stack */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>INTERACTIVE ABSTRACTION STACK</span>
                    <span>SELECT LAYER TO INSPECT</span>
                  </div>
                  <div className="space-y-2">
                    {NAND_LAYERS.map((layer, idx) => {
                      const active = idx === activeNandLayer
                      return (
                        <button
                          key={layer.level}
                          type="button"
                          onClick={() => setActiveNandLayer(idx)}
                          className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                            active
                              ? 'border-cyan-400/55 bg-gradient-to-r from-cobalt/25 to-cyan-500/10 shadow-[0_0_24px_rgba(6,182,212,0.16)]'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                                  active
                                    ? 'bg-cyan-400 text-[#0B0E17]'
                                    : 'bg-white/10 text-slate-300'
                                }`}
                              >
                                {layer.level}
                              </span>
                              <span className="font-display text-sm font-semibold text-white">
                                {layer.name}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-cyan-300">
                              {layer.scope}
                            </span>
                          </div>

                          {active && (
                            <motion.div
                              initial={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-2.5 border-t border-white/10 pt-2.5"
                            >
                              <p className="text-xs leading-relaxed text-slate-300">
                                {layer.detail}
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {layer.modules.map((mod) => (
                                  <span
                                    key={mod}
                                    className="rounded-md border border-cyan-400/25 bg-cyan-950/50 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                                  >
                                    {mod}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Details */}
              <div className="flex flex-col justify-between border-t border-white/10 p-6 sm:p-9 lg:col-span-6 lg:border-t-0 lg:border-l">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                      PROJECT {nand2tetris.index}
                    </span>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200">
                      {nand2tetris.badge}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      CS2310 · {nand2tetris.period}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {nand2tetris.title}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-cyan-300">
                    {nand2tetris.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {nand2tetris.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-6 space-y-2.5">
                    {nand2tetris.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Topics */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {nand2tetris.technologies.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status Callout Footer + GitHub Repo */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Active Inspection
                    </div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-white">
                      {currentNand.level}: {currentNand.name}
                    </div>
                  </div>
                  {nand2tetris.githubUrl && (
                    <MagneticWrapper>
                      <a
                        href={nand2tetris.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="GITHUB"
                        className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Nand2Tetris Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </MagneticWrapper>
                  )}
                </div>
              </div>
            </div>
          </motion.article>

          {/* ================================================================
              PROJECT 3: RISC-V & SYSTEMS DESIGN — Precision Blueprint Schematic
             ================================================================ */}
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[32px] border border-obsidian/12 bg-gradient-to-br from-white via-ivory to-lavender-soft/40 shadow-[0_24px_70px_rgba(17,19,24,0.07)]"
          >
            <div className="bg-blueprint-light grid lg:grid-cols-12">
              {/* Left Narrative & Academic Coursework Label */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <span className="rounded-lg bg-obsidian px-2.5 py-1 font-mono text-[11px] font-semibold text-ivory">
                      PROJECT {riscv.index}
                    </span>
                    <span className="rounded-full border border-lavender/30 bg-lavender-soft px-3 py-1 font-mono text-[11px] font-semibold text-violet-800">
                      {riscv.badge} · IIT Madras
                    </span>
                    <span className="font-mono text-[11px] text-slate-muted">
                      CS2610 · {riscv.period}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
                    {riscv.title}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-cobalt-deep">{riscv.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-muted sm:text-base">
                    {riscv.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {riscv.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-graphite sm:text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {riscv.technologies.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-obsidian/10 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-obsidian"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-obsidian/10 pt-6">
                  {riscv.githubUrl && (
                    <MagneticWrapper>
                      <a
                        href={riscv.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="GITHUB"
                        className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-5 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Inspect CS2610-COA Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </MagneticWrapper>
                  )}
                  <span className="font-mono text-[11px] text-slate-muted">
                    Academic Systems Coursework
                  </span>
                </div>
              </div>

              {/* Right Interactive RISC-V Blueprint Schematic + Isometric 3D Visual */}
              <div className="flex flex-col justify-between border-t border-obsidian/10 bg-white/75 p-6 backdrop-blur-sm sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l">
                <div className="overflow-hidden rounded-2xl border border-obsidian/10 bg-ivory">
                  <img
                    src={riscv.image}
                    alt={riscv.imageAlt}
                    className="h-52 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-56"
                  />
                </div>

                {/* Interactive Animated SVG RISC-V Pipeline Datapath */}
                <div className="mt-5 rounded-2xl border border-obsidian/10 bg-white p-4 shadow-xs">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-cobalt uppercase">
                      RISC-V 5-Stage Pipeline Schematic
                    </span>
                    <button
                      type="button"
                      onClick={() => setForwardingEnabled((p) => !p)}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                        forwardingEnabled
                          ? 'border-cobalt/35 bg-cobalt/10 text-cobalt-deep'
                          : 'border-obsidian/15 bg-ivory text-slate-muted'
                      }`}
                    >
                      Forwarding Loop: {forwardingEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Interactive SVG Pipeline Diagram */}
                  <div className="overflow-x-auto pb-1">
                    <svg
                      viewBox="0 0 540 120"
                      className="h-auto w-full min-w-[440px]"
                      role="img"
                      aria-label="Interactive RISC-V 5-stage pipeline schematic"
                    >
                      {/* Bus connectors */}
                      <line
                        x1="54"
                        y1="52"
                        x2="486"
                        y2="52"
                        stroke="#CBD5E1"
                        strokeWidth="2.5"
                      />
                      {/* Animated signal pulse along bus */}
                      {!reducedMotion && (
                        <motion.line
                          x1="54"
                          y1="52"
                          x2="486"
                          y2="52"
                          stroke="#2563EB"
                          strokeWidth="2.5"
                          strokeDasharray="16 24"
                          animate={{ strokeDashoffset: [0, -40] }}
                          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                        />
                      )}

                      {/* Data Forwarding Loop EX/MEM -> EX */}
                      {forwardingEnabled && (
                        <path
                          d="M 380 76 C 380 108, 270 108, 270 76"
                          fill="none"
                          stroke="#06B6D4"
                          strokeWidth="2"
                          strokeDasharray="5 4"
                        />
                      )}

                      {RISCV_STAGES.map((stage, i) => {
                        const x = 18 + i * 106
                        const isSelected = i === activeRiscvStage
                        return (
                          <g
                            key={stage.code}
                            onClick={() => setActiveRiscvStage(i)}
                            className="cursor-pointer"
                          >
                            <rect
                              x={x}
                              y="24"
                              width="84"
                              height="54"
                              rx="12"
                              fill={isSelected ? '#111318' : '#FBFBF8'}
                              stroke={isSelected ? '#2563EB' : '#CBD5E1'}
                              strokeWidth={isSelected ? '2' : '1.2'}
                            />
                            <text
                              x={x + 42}
                              y="47"
                              textAnchor="middle"
                              fill={isSelected ? '#38BDF8' : '#2563EB'}
                              fontSize="13"
                              fontWeight="700"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {stage.code}
                            </text>
                            <text
                              x={x + 42}
                              y="65"
                              textAnchor="middle"
                              fill={isSelected ? '#E2E8F0' : '#525866'}
                              fontSize="8.5"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {stage.unit.split(' ')[0]}
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  </div>

                  {/* Selected Stage Readout */}
                  <div className="mt-2 rounded-xl border border-obsidian/8 bg-ivory p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-obsidian">
                        {currentRiscv.code} — {currentRiscv.name}
                      </span>
                      <span className="rounded-md bg-cobalt/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cobalt-deep">
                        {currentRiscv.signal}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                      {currentRiscv.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Independent Projects & Applied AI / Frontend Explorations */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-medium tracking-[0.2em] text-lavender uppercase">
                Independent Builds &amp; Applied AI
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
                Additional Engineering Experiments.
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-muted sm:text-sm">
              Self-initiated tools spanning voice assistants, LLM workflow automation, generative AI,
              and responsive frontend interfaces.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDEPENDENT_BUILDS.map((build, idx) => (
              <motion.a
                key={build.id}
                href={build.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-obsidian/10 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-ivory-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-cobalt-deep">
                      {build.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt" />
                  </div>
                  <h4 className="mt-3.5 font-display text-lg font-bold text-obsidian transition-colors group-hover:text-cobalt-deep">
                    {build.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-muted">
                    {build.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-obsidian/8 pt-3">
                  {build.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-obsidian/8 bg-ivory px-2 py-0.5 font-mono text-[10px] text-graphite"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
