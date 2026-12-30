import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Code2, Cpu, Database, Globe, Layers, Wrench } from 'lucide-react'
import { useState } from 'react'
import { SKILL_CATEGORIES } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

const CATEGORY_ICONS = {
  code: Code2,
  brain: Brain,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
  all: Layers,
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')

  const realCategories = SKILL_CATEGORIES.filter((cat) => cat.id !== 'all')
  const visibleCategories =
    activeCategory === 'all'
      ? realCategories
      : realCategories.filter((cat) => cat.id === activeCategory)

  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, languages, and foundations I work with."
          description="Technical skills built through coursework, self-study, and hands-on student projects."
        />

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id
            const Icon = CATEGORY_ICONS[category.icon || category.id] || Layers
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors sm:text-[15px] ${
                  isSelected
                    ? 'border-sky-300/45 text-white'
                    : 'border-white/14 bg-white/[0.04] text-zinc-200 hover:border-white/25 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-500/28 via-indigo-500/28 to-violet-500/28 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                  />
                )}
                <Icon className={`h-4 w-4 ${isSelected ? 'text-sky-200' : 'text-zinc-400'}`} />
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Category Cards Grid */}
        <motion.div
          layout
          className={`grid gap-6 ${
            activeCategory === 'all' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'max-w-3xl grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.icon] || Code2
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
                    <div className="mb-6 flex items-center gap-3.5">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-gradient-to-br ${category.accent}`}
                      >
                        <Icon className={`h-5.5 w-5.5 ${category.iconColor}`} />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white sm:text-[22px]">
                          {category.label}
                        </h3>
                        <p className="font-mono text-xs tracking-[0.08em] text-zinc-300 uppercase">
                          {category.skills.length}{' '}
                          {category.skills.length === 1 ? 'skill' : 'skills'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="group/chip flex flex-col rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2.5 transition-all duration-200 hover:border-sky-300/40 hover:bg-white/[0.11]"
                        >
                          <span className="text-[15px] font-semibold text-white">
                            {skill.name}
                          </span>
                          <span className="mt-0.5 text-[13px] text-zinc-300 group-hover/chip:text-zinc-200">
                            {skill.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
