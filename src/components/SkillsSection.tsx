import { motion } from 'framer-motion'
import { Cpu, Globe, Network, Terminal, Wrench } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  SKILL_CATEGORIES,
  SKILL_CONSTELLATION_NODES,
  type SkillNode,
} from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

const CATEGORY_COLORS: Record<string, string> = {
  programming: '#2563EB',
  web: '#06B6D4',
  'ai-data': '#8B5CF6',
  tools: '#111318',
}

export function SkillsSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [activeNodeId, setActiveNodeId] = useState<string>('python')

  const activeNode: SkillNode | undefined = useMemo(
    () => SKILL_CONSTELLATION_NODES.find((n) => n.id === activeNodeId),
    [activeNodeId]
  )

  const uniqueEdges = useMemo(() => {
    const seen = new Set<string>()
    const edges: { from: SkillNode; to: SkillNode; key: string }[] = []
    for (const node of SKILL_CONSTELLATION_NODES) {
      for (const targetId of node.connections) {
        const key = [node.id, targetId].sort().join('--')
        if (!seen.has(key)) {
          const target = SKILL_CONSTELLATION_NODES.find((n) => n.id === targetId)
          if (target) {
            seen.add(key)
            edges.push({ from: node, to: target, key })
          }
        }
      }
    }
    return edges
  }, [])

  const allSkills = useMemo(
    () => SKILL_CATEGORIES.flatMap((c) => c.skills),
    []
  )

  const isNodeHighlighted = (node: SkillNode) => {
    if (selectedCategory !== 'all') {
      return node.category === selectedCategory
    }
    if (!activeNode) return true
    return node.id === activeNode.id || activeNode.connections.includes(node.id)
  }

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-obsidian/8 bg-ivory-soft/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-cobalt uppercase">
              05 // Technical Toolkit
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian sm:text-5xl">
              Technology Constellation.
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'border-obsidian bg-obsidian text-ivory shadow-xs'
                  : 'border-obsidian/12 bg-white text-graphite hover:border-cobalt/40'
              }`}
            >
              All Clusters
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'border-cobalt bg-cobalt text-white shadow-xs'
                    : 'border-obsidian/12 bg-white text-graphite hover:border-cobalt/40'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: selectedCategory === cat.id ? '#ffffff' : cat.color,
                  }}
                />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Constellation Map (Desktop & Tablet) */}
        <div className="mb-10 hidden overflow-hidden rounded-[32px] border border-obsidian/12 bg-white p-6 shadow-[0_24px_65px_rgba(17,19,24,0.07)] md:block">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-obsidian/8 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-muted">
              <Network className="h-4 w-4 text-cobalt" />
              <span>
                Hover or select any technology node to trace how tools connect across projects
              </span>
            </div>
            {activeNode && (
              <div className="inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt/8 px-3 py-1 font-mono text-xs text-cobalt-deep">
                <span className="font-semibold">{activeNode.label}</span>
                <span className="text-slate-muted">→</span>
                <span>{activeNode.connections.length} linked nodes</span>
              </div>
            )}
          </div>

          <div className="bg-blueprint-light relative h-[430px] w-full overflow-hidden rounded-2xl border border-obsidian/8 bg-ivory/40">
            {/* SVG Edges */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {uniqueEdges.map(({ from, to, key }) => {
                const edgeActive =
                  selectedCategory !== 'all'
                    ? from.category === selectedCategory && to.category === selectedCategory
                    : activeNode
                      ? from.id === activeNode.id || to.id === activeNode.id
                      : false

                return (
                  <line
                    key={key}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={edgeActive ? '#2563EB' : '#94A3B8'}
                    strokeOpacity={edgeActive ? 0.72 : 0.22}
                    strokeWidth={edgeActive ? 0.48 : 0.22}
                    strokeDasharray={edgeActive ? undefined : '0.8 0.8'}
                  />
                )
              })}
            </svg>

            {/* Interactive Nodes */}
            {SKILL_CONSTELLATION_NODES.map((node) => {
              const highlighted = isNodeHighlighted(node)
              const isSelected = node.id === activeNodeId && selectedCategory === 'all'
              const dotColor = CATEGORY_COLORS[node.category] ?? '#2563EB'

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => {
                    setSelectedCategory('all')
                    setActiveNodeId(node.id)
                  }}
                  onClick={() => {
                    setSelectedCategory('all')
                    setActiveNodeId(node.id)
                  }}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          scale: isSelected ? 1.1 : highlighted ? 1 : 0.92,
                          opacity: highlighted ? 1 : 0.35,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold shadow-sm transition-shadow ${
                    isSelected
                      ? 'z-20 border-cobalt bg-obsidian text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]'
                      : highlighted
                        ? 'z-10 border-obsidian/15 bg-white text-obsidian hover:border-cobalt/50'
                        : 'border-obsidian/8 bg-white/80 text-slate-muted'
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: isSelected ? '#38BDF8' : dotColor }}
                    />
                    {node.label}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Structured Skill Clusters Grid (Always visible, mobile-optimized & accessible) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const dimmed = selectedCategory !== 'all' && selectedCategory !== category.id
            return (
              <motion.div
                key={category.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`rounded-3xl border bg-white p-5 transition-all duration-300 ${
                  dimmed
                    ? 'border-obsidian/8 opacity-45'
                    : 'border-obsidian/12 shadow-[0_12px_36px_rgba(17,19,24,0.05)] hover:border-cobalt/35'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.id === 'programming' && <Terminal className="h-4 w-4" />}
                    {category.id === 'web' && <Globe className="h-4 w-4" />}
                    {category.id === 'ai-data' && <Cpu className="h-4 w-4" />}
                    {category.id === 'tools' && <Wrench className="h-4 w-4" />}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-obsidian">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-slate-muted">{category.tagline}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-obsidian/10 bg-ivory px-3 py-1.5 font-mono text-xs font-medium text-obsidian transition-colors hover:border-cobalt/40 hover:bg-cobalt/6 hover:text-cobalt-deep"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Continuous Dual-Track Marquee Showcase */}
        <div className="marquee-container mt-10 space-y-3 overflow-hidden rounded-2xl border border-obsidian/10 bg-white/80 py-4">
          <div className="animate-marquee-left flex w-max gap-3">
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span
                key={`row1-${skill}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-ivory px-4 py-1.5 font-mono text-xs font-medium text-graphite whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                {skill}
              </span>
            ))}
          </div>
          <div className="animate-marquee-right flex w-max gap-3">
            {[...allSkills.slice().reverse(), ...allSkills.slice().reverse()].map((skill, idx) => (
              <span
                key={`row2-${skill}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-white px-4 py-1.5 font-mono text-xs font-medium text-slate-muted whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
