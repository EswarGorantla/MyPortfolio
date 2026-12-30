import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Cpu, Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS } from '../data/portfolio'
import { ProjectVisual } from './ProjectVisuals'
import { GithubIcon } from './ui/BrandIcons'
import { InteractiveButton } from './ui/InteractiveButton'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

function ArchitectureExplorer({ steps, summary, defaultOpen = false, accent = 'indigo' }) {
  const [selectedId, setSelectedId] = useState(steps[0]?.id)
  const [open, setOpen] = useState(defaultOpen)
  const activeStep = steps.find((s) => s.id === selectedId) || steps[0]

  const accentBorder =
    accent === 'cyan'
      ? 'border-cyan-400/50 bg-cyan-400/18 text-white'
      : accent === 'violet'
        ? 'border-violet-400/50 bg-violet-400/18 text-white'
        : 'border-indigo-400/55 bg-indigo-500/22 text-white'

  return (
    <div className="mt-7 border-t border-white/12 pt-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/14 bg-white/[0.06] px-4 py-3 text-left text-sm font-semibold text-white transition-colors hover:border-indigo-300/45 hover:bg-white/[0.11]"
      >
        <span className="inline-flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-sky-300" />
          Technical Architecture
          <span className="rounded-md bg-white/[0.1] px-2 py-0.5 font-mono text-xs text-zinc-200">
            {steps.length} stages
          </span>
        </span>
        <ChevronDown
          className={`h-4.5 w-4.5 text-zinc-200 transition-transform duration-300 ${
            open ? 'rotate-180 text-sky-300' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-2xl border border-white/12 bg-[#080b16]/90 p-5 sm:p-6">
              <p className="text-[15px] leading-relaxed text-zinc-200 sm:text-base">{summary}</p>

              {/* Pipeline Flow Nodes */}
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
                {steps.map((step, index) => {
                  const isActive = step.id === activeStep.id
                  return (
                    <div key={step.id} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedId(step.id)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                          isActive
                            ? `${accentBorder} shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)]`
                            : 'border-white/12 bg-white/[0.045] text-zinc-100 hover:border-white/28 hover:text-white'
                        }`}
                      >
                        <span className="block font-mono text-[10px] tracking-[0.08em] text-zinc-300 uppercase">
                          {String(index + 1).padStart(2, '0')} · {step.short}
                        </span>
                        <span className="mt-0.5 block text-[13px] font-semibold sm:whitespace-nowrap">
                          {step.label}
                        </span>
                      </button>
                      {index < steps.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Selected Stage Detail Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 rounded-xl border border-sky-300/20 bg-white/[0.05] px-4 py-4"
                >
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-sky-300 uppercase">
                    {activeStep.layer} Stage
                  </p>
                  <p className="mt-1 text-base font-bold text-white">{activeStep.label}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-200">
                    {activeStep.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Projects({ onMissingLink }) {
  const featured = PROJECTS.find((p) => p.featured)
  const secondary = PROJECTS.filter((p) => !p.featured)

  const handleRepoClick = (e, project) => {
    if (!project.githubUrl) {
      e.preventDefault()
      onMissingLink(`${project.title} repository`)
    }
  }

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Student Projects"
          title="Practical projects I've built."
          description="Hands-on builds developed as a student spanning local Retrieval-Augmented Generation, predictive ML diagnostics, and data analytics pipelines."
        />

        {/* Flagship Project Card (RAG Analyzer) */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <SpotlightCard
              tilt
              maxTilt={2}
              spotlightColor="rgba(99, 102, 241, 0.24)"
              className="border-indigo-400/35 bg-gradient-to-br from-indigo-500/[0.12] via-[#121628]/80 to-cyan-500/[0.06] p-7 sm:p-9 lg:p-10"
            >
              {/* Luminous top hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-10 left-10 h-px bg-gradient-to-r from-transparent via-indigo-400/80 to-transparent"
              />

              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
                {/* Details */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.1em] text-indigo-100 uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                      {featured.badge}
                    </span>
                    <span className="font-mono text-sm text-zinc-300">
                      Project {featured.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.1rem]">
                    {featured.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-sm font-medium text-sky-200">
                    {featured.subtitle}
                  </p>
                  <p className="mt-4 text-base leading-[1.75] text-zinc-100 sm:text-[17px] lg:text-[18px]">
                    {featured.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-indigo-300/30 bg-indigo-500/18 px-3 py-1.5 font-mono text-[13px] font-medium text-indigo-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key Features */}
                  <ul className="mt-6 grid gap-2.5 text-[15px] leading-relaxed text-zinc-100 sm:grid-cols-2 sm:text-base">
                    {featured.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <InteractiveButton
                      href={featured.githubUrl || '#projects'}
                      target={featured.githubUrl ? '_blank' : undefined}
                      rel={featured.githubUrl ? 'noopener noreferrer' : undefined}
                      variant="primary"
                      size="md"
                      onClick={(e) => handleRepoClick(e, featured)}
                    >
                      <GithubIcon className="h-4.5 w-4.5" />
                      GitHub Repository
                      <ArrowUpRight className="h-4 w-4" />
                    </InteractiveButton>
                    <span className="inline-flex items-center gap-2 font-mono text-sm text-zinc-200">
                      <Cpu className="h-4 w-4 text-sky-300" />
                      Runs 100% locally via Ollama
                    </span>
                  </div>
                </div>

                {/* Bespoke Visual Preview */}
                <ProjectVisual type={featured.visualType} />
              </div>

              {/* Expandable RAG Architecture Flow */}
              <ArchitectureExplorer
                steps={featured.architectureSteps}
                summary={featured.architectureSummary}
                defaultOpen
                accent="indigo"
              />
            </SpotlightCard>
          </motion.div>
        )}

        {/* Secondary Projects Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {secondary.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <SpotlightCard
                tilt
                maxTilt={2.5}
                spotlightColor={
                  project.accent === 'cyan'
                    ? 'rgba(56, 189, 248, 0.18)'
                    : 'rgba(139, 92, 246, 0.18)'
                }
                className="flex w-full flex-col p-7 sm:p-8 lg:p-9"
              >
                <ProjectVisual type={project.visualType} />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-[0.08em] uppercase ${
                      project.accent === 'cyan'
                        ? 'border-cyan-400/35 bg-cyan-500/15 text-cyan-100'
                        : 'border-violet-400/35 bg-violet-500/15 text-violet-100'
                    }`}
                  >
                    {project.badge}
                  </span>
                  <span className="font-mono text-sm text-zinc-300">Project {project.index}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-white sm:text-[1.6rem]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-sm text-sky-200/90">{project.subtitle}</p>
                <p className="mt-4 text-base leading-[1.72] text-zinc-100 sm:text-[17px]">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/14 bg-white/[0.06] px-3 py-1.5 font-mono text-[13px] font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key Features */}
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-zinc-100 sm:text-base">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${
                          project.accent === 'cyan' ? 'bg-cyan-400' : 'bg-violet-400'
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <InteractiveButton
                    href={project.githubUrl || '#projects'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                    variant="secondary"
                    size="md"
                    onClick={(e) => handleRepoClick(e, project)}
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub Repository
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                  </InteractiveButton>

                  <ArchitectureExplorer
                    steps={project.architectureSteps}
                    summary={project.architectureSummary}
                    accent={project.accent}
                  />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
