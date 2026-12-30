import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { InteractiveButton } from './ui/InteractiveButton'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

export function Contact({ onNotify, onMissingLink }) {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      onNotify({
        tone: 'success',
        title: 'Email copied',
        message: PROFILE.email,
      })
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      onNotify({
        tone: 'info',
        title: 'Copy manually',
        message: PROFILE.email,
      })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subjectText =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    const bodyLines = [
      `Hi Eswar,`,
      ``,
      form.message.trim(),
      ``,
      `---`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
    ]
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`

    window.location.href = mailtoUrl
    onNotify({
      tone: 'success',
      title: 'Email client opened',
      message: `Draft prepared for ${PROFILE.email}. Review and press send in your mail app.`,
    })
  }

  const handleSocialClick = (e, label, url) => {
    if (!url) {
      e.preventDefault()
      onMissingLink(label)
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something meaningful together."
          description="Seeking internship and entry-level opportunities in Software Engineering, AI/ML, and Data Science — always glad to connect and learn."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.18)"
              className="flex h-full flex-col justify-between p-7 sm:p-9"
            >
              <div>
                <h3 className="text-2xl font-bold text-white">Direct channels</h3>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                  Reach out directly via email or phone for internship opportunities, entry-level
                  roles, or project discussions.
                </p>

                <div className="mt-7 space-y-4">
                  {/* Email Item */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/14 bg-white/[0.06] p-4 transition-colors hover:border-sky-300/45">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3.5 text-left"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-200">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs tracking-[0.1em] text-zinc-300 uppercase">
                          Email
                        </p>
                        <p className="truncate text-sm font-semibold text-white sm:text-[15px]">
                          {PROFILE.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/14 bg-white/[0.08] text-white transition-colors hover:border-sky-300/45 hover:bg-white/[0.14]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone Item */}
                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/14 bg-white/[0.06] p-4 transition-colors hover:border-indigo-300/45"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-200">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs tracking-[0.1em] text-zinc-300 uppercase">
                        Phone
                      </p>
                      <p className="text-[15px] font-semibold text-white">{PROFILE.phone}</p>
                    </div>
                  </a>
                </div>

                {/* Primary Email CTA */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <InteractiveButton href={`mailto:${PROFILE.email}`} variant="primary" size="md">
                    <Mail className="h-4.5 w-4.5" />
                    Email Me
                  </InteractiveButton>
                  <InteractiveButton variant="secondary" size="md" onClick={handleCopyEmail}>
                    {copied ? (
                      <Check className="h-4.5 w-4.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-4.5 w-4.5" />
                    )}
                    {copied ? 'Copied' : 'Copy Email'}
                  </InteractiveButton>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-9 flex flex-wrap gap-3 border-t border-white/12 pt-6">
                <a
                  href={PROFILE.socials.github || '#contact'}
                  target={PROFILE.socials.github ? '_blank' : undefined}
                  rel={PROFILE.socials.github ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, 'GitHub profile', PROFILE.socials.github)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-indigo-300/45 hover:bg-white/[0.12]"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
                <a
                  href={PROFILE.socials.linkedin || '#contact'}
                  target={PROFILE.socials.linkedin ? '_blank' : undefined}
                  rel={PROFILE.socials.linkedin ? 'noopener noreferrer' : undefined}
                  onClick={(e) =>
                    handleSocialClick(e, 'LinkedIn profile', PROFILE.socials.linkedin)
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-indigo-300/45 hover:bg-white/[0.12]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Contact Form (transparent mailto composer) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard spotlightColor="rgba(129, 140, 248, 0.16)" className="p-7 sm:p-9">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="mb-3">
                  <h3 className="text-2xl font-bold text-white">Compose a message</h3>
                  <p className="mt-1.5 text-[15px] text-zinc-300">
                    Submitting opens a pre-filled draft in your default email application.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs font-medium tracking-[0.08em] text-zinc-200 uppercase">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-white placeholder-zinc-400 transition-colors outline-none focus:border-sky-400/65 focus:bg-white/[0.1]"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs font-medium tracking-[0.08em] text-zinc-200 uppercase">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-white placeholder-zinc-400 transition-colors outline-none focus:border-sky-400/65 focus:bg-white/[0.1]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-mono text-xs font-medium tracking-[0.08em] text-zinc-200 uppercase">
                    Subject
                  </span>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Software Engineering Internship / Collaboration"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-white placeholder-zinc-400 transition-colors outline-none focus:border-sky-400/65 focus:bg-white/[0.1]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-xs font-medium tracking-[0.08em] text-zinc-200 uppercase">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or opportunity..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base leading-relaxed text-white placeholder-zinc-400 transition-colors outline-none focus:border-sky-400/65 focus:bg-white/[0.1]"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-xs text-zinc-300">
                    Uses mailto: → opens your mail app directly
                  </p>
                  <InteractiveButton type="submit" variant="primary" size="md">
                    <Send className="h-4.5 w-4.5" />
                    Open Email Draft
                  </InteractiveButton>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
