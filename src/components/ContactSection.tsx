import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { MagneticWrapper } from './MagneticButton'

const TOPICS = [
  'Internship / Engineering Role',
  'AI / Systems Collaboration',
  'General Technical Chat',
]

export function ContactSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [topic, setTopic] = useState(TOPICS[0])
  const [senderName, setSenderName] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback if clipboard API is unavailable
    }
  }

  const composedSubject = `[Portfolio] ${topic}${senderName ? ` — ${senderName}` : ''}`
  const composedBody = [
    'Hi V Bablu Nayak,',
    '',
    message.trim() || `I came across your portfolio and would like to connect regarding ${topic.toLowerCase()}.`,
    '',
    senderName ? `Best,\n${senderName}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${composedSubject}\n\n${composedBody}`
      )
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2200)
    } catch {
      // Clipboard unsupported
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* Atmospheric subtle lavender & cobalt glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-0 -z-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),rgba(37,99,235,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[36px] border border-obsidian/12 bg-white shadow-[0_30px_90px_rgba(17,19,24,0.09)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Direct Outreach Channels */}
            <div className="flex min-w-0 flex-col justify-between bg-obsidian p-6 text-ivory sm:p-10 lg:col-span-5">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-[11px] text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>06 // Get In Touch</span>
                </div>

                <h2 className="font-display text-[1.65rem] leading-tight font-bold tracking-tight text-white sm:text-4xl">
                  Have an interesting idea? Let&apos;s build something.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Open to software engineering opportunities, AI/ML and systems collaborations, and
                  technical conversations.
                </p>

                {/* Direct Contact Cards */}
                <div className="mt-8 space-y-3">
                  {/* Email Card with Copy */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 transition-colors hover:border-cyan-400/40 sm:flex-nowrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cobalt text-white">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          Email
                        </div>
                        <div className="break-all text-sm font-medium text-white">
                          {PROFILE.email}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      data-cursor="COPY"
                      className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:bg-white/20"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 transition-colors hover:border-white/30"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                        <GitHubIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          GitHub
                        </div>
                        <div className="text-sm font-medium text-white">github.com/Bablu-Nayak</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 transition-colors hover:border-white/30"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                        <LinkedInIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          LinkedIn
                        </div>
                        <div className="text-sm font-medium text-white">
                          linkedin.com/in/V-Bablu-Nayak
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <a
                  href={PROFILE.resumePath}
                  download="V_Bablu_Nayak_Resume.pdf"
                  data-cursor="RESUME"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/15 px-5 py-3.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Email Draft Composer (Honest mailto launcher, no fake submission) */}
            <div className="flex min-w-0 flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="mb-2 font-mono text-xs font-semibold tracking-wider text-cobalt uppercase">
                  Direct Email Composer
                </div>
                <h3 className="font-display text-2xl font-bold text-obsidian">
                  Prepare a message in one step
                </h3>
                <p className="mt-1 text-sm text-slate-muted">
                  Compose your note below and launch it directly in your email client, or copy the
                  formatted draft.
                </p>

                {/* Topic Selector Pills */}
                <div className="mt-6">
                  <label className="mb-2 block font-mono text-[11px] font-semibold tracking-wider text-slate-muted uppercase">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                          topic === item
                            ? 'border-cobalt bg-cobalt text-white shadow-xs'
                            : 'border-obsidian/12 bg-ivory text-graphite hover:border-cobalt/40'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inputs */}
                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-semibold tracking-wider text-slate-muted uppercase"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter, Engineer, or Collaborator"
                      className="w-full rounded-2xl border border-obsidian/14 bg-ivory px-4 py-3 text-sm text-obsidian placeholder:text-slate-muted/60 focus:border-cobalt focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-semibold tracking-wider text-slate-muted uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about an internship, systems project, or idea..."
                      className="w-full resize-y rounded-2xl border border-obsidian/14 bg-ivory px-4 py-3 text-sm text-obsidian placeholder:text-slate-muted/60 focus:border-cobalt focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-obsidian/10 pt-6">
                <MagneticWrapper>
                  <a
                    href={mailtoHref}
                    data-cursor="MAILTO"
                    className="inline-flex items-center gap-2 rounded-2xl bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(37,99,235,0.26)] transition-colors hover:bg-cobalt-deep"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </a>
                </MagneticWrapper>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-2xl border border-obsidian/14 bg-white px-5 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:border-cobalt/40 hover:text-cobalt"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Draft Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
