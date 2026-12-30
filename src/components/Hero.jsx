import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, Eye, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { InteractiveButton } from './ui/InteractiveButton'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero({ onDownloadResume, onOpenResume, onMissingLink }) {
  const handleSocialClick = (e, label, url) => {
    if (!url) {
      e.preventDefault()
      onMissingLink(label)
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-center px-4 pt-32 pb-16 sm:px-6 lg:px-8"
    >
      {/* Subtle floating geometric particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '12%', top: '24%', size: 4, delay: 0, duration: 7 },
          { left: '84%', top: '20%', size: 3, delay: 1.2, duration: 8 },
          { left: '76%', top: '72%', size: 4, delay: 0.6, duration: 6.5 },
          { left: '18%', top: '78%', size: 3, delay: 1.8, duration: 9 },
          { left: '52%', top: '16%', size: 2.5, delay: 0.9, duration: 7.5 },
        ].map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-sky-300/45 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.75, 0.25] }}
            transition={{
              repeat: Infinity,
              duration: p.duration,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#161c2f]/80 via-[#0d1120]/72 to-[#090c18]/72 p-7 shadow-[0_44px_110px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-11 lg:p-14 xl:p-16"
        >
          {/* Specular top glow line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-12 left-12 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
          />
          {/* Corner ambient highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-[90px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-12">
            {/* Left Primary Content */}
            <div className="flex flex-col items-start">
              {/* Availability Badge */}
              <motion.div variants={itemVariants} className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-emerald-400/[0.12] px-4 py-2 text-sm font-medium text-emerald-100">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  {PROFILE.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-2 text-sm text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 text-sky-300" />
                  {PROFILE.location}
                </span>
              </motion.div>

              {/* Name — 64–80px on desktop */}
              <motion.h1
                variants={itemVariants}
                className="text-gradient-hero text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[5rem] leading-[1.03]"
              >
                {PROFILE.name}
              </motion.h1>

              {/* Professional Headline — 26–34px on desktop */}
              <motion.p
                variants={itemVariants}
                className="mt-5 font-display text-lg font-semibold tracking-[-0.015em] text-sky-200 sm:text-xl md:text-2xl lg:text-[1.7rem] xl:text-[1.95rem] leading-snug"
              >
                {PROFILE.headline}
              </motion.p>

              {/* Introduction — 17–19px */}
              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-2xl text-base leading-[1.75] text-zinc-100/90 sm:text-[17px] lg:text-[19px]"
              >
                {PROFILE.heroIntro}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-3.5">
                <InteractiveButton
                  href="#projects"
                  variant="primary"
                  size="lg"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  View My Projects
                  <ArrowDownRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </InteractiveButton>

                <InteractiveButton variant="secondary" size="lg" onClick={onDownloadResume}>
                  <Download className="h-4.5 w-4.5 text-sky-300" />
                  Download Resume
                </InteractiveButton>

                <InteractiveButton
                  href="#contact"
                  variant="ghost"
                  size="lg"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Contact Me
                </InteractiveButton>
              </motion.div>

              {/* Social Links Row */}
              <motion.div
                variants={itemVariants}
                className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-white/12 pt-7"
              >
                <a
                  href={PROFILE.socials.github || '#contact'}
                  target={PROFILE.socials.github ? '_blank' : undefined}
                  rel={PROFILE.socials.github ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, 'GitHub profile', PROFILE.socials.github)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-indigo-300/45 hover:bg-white/[0.12] hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
                <a
                  href={PROFILE.socials.linkedin || '#contact'}
                  target={PROFILE.socials.linkedin ? '_blank' : undefined}
                  rel={PROFILE.socials.linkedin ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, 'LinkedIn profile', PROFILE.socials.linkedin)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-indigo-300/45 hover:bg-white/[0.12] hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-sky-300/45 hover:bg-white/[0.12] hover:text-white"
                >
                  <Mail className="h-4 w-4 text-sky-300" />
                  Email
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-violet-300/45 hover:bg-white/[0.12] hover:text-white"
                >
                  <Eye className="h-4 w-4 text-violet-300" />
                  View Resume
                </button>
              </motion.div>
            </div>

            {/* Right Engineering Snapshot Card (no duplicated Education details!) */}
            <motion.div variants={itemVariants} className="hidden lg:block">
              <div className="relative rounded-2xl border border-white/14 bg-[#0a0e1b]/82 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <div className="mb-5 flex items-center justify-between border-b border-white/12 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                  </div>
                  <span className="font-mono text-xs text-zinc-300">snapshot.json</span>
                </div>

                <div className="space-y-3.5 font-mono text-[13px] leading-relaxed">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-zinc-400">focus</span>
                    <span className="text-right font-medium text-white">AI/ML &amp; Data Science</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-zinc-400">cgpa</span>
                    <span className="text-right text-base font-bold text-sky-300">9.68</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-zinc-400">leadership</span>
                    <span className="text-right font-medium text-indigo-200">VP – AIML Wing</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-zinc-400">seeking</span>
                    <span className="text-right font-medium text-emerald-300">Internships / Entry-Level</span>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-indigo-400/28 bg-gradient-to-br from-indigo-500/16 via-sky-500/10 to-transparent p-4">
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-sky-200 uppercase">
                    Learning &amp; Building
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Machine Learning', 'Deep Learning', 'RAG Systems', 'Data Pipelines'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/14 bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-white"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group flex flex-col items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-zinc-300 uppercase transition-colors hover:text-white"
          >
            <span>Scroll</span>
            <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-white/25 p-1 transition-colors group-hover:border-sky-300/60">
              <motion.span
                className="h-2 w-1 rounded-full bg-sky-300"
                animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
