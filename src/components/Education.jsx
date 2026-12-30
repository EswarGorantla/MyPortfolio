import { motion } from 'framer-motion'
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in Computer Science & AI."
          description="Building strong theoretical and practical engineering mastery."
        />

        <div className="relative pl-7 sm:pl-11">
          {/* Vertical gradient timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-sky-400/75 via-indigo-400/50 to-transparent sm:left-4"
          />

          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Glowing timeline node aligned to line center */}
              <span
                aria-hidden="true"
                className="absolute top-9 -left-[25.5px] flex h-4.5 w-4.5 items-center justify-center rounded-full border border-sky-300/75 bg-[#070910] shadow-[0_0_18px_rgba(56,189,248,0.7)] sm:-left-[36.5px]"
              >
                <span className="h-2 w-2 rounded-full bg-sky-300" />
              </span>

              <SpotlightCard
                spotlightColor="rgba(56, 189, 248, 0.16)"
                className="p-7 sm:p-9 lg:p-10"
              >
                <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.1em] text-sky-100 uppercase">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {edu.status}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100">
                        <Calendar className="h-3.5 w-3.5 text-sky-300" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="pt-1 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                      {edu.institution}
                    </h3>

                    <div className="space-y-1.5 pt-1 text-base sm:text-[18px]">
                      <p className="font-semibold text-sky-200">{edu.degree}</p>
                      <p className="text-zinc-100">{edu.branch}</p>
                    </div>

                    <p className="inline-flex items-center gap-2 pt-1 text-sm text-zinc-300">
                      <MapPin className="h-4 w-4 text-sky-300" />
                      Amaravati, Andhra Pradesh
                    </p>
                  </div>

                  {/* Highlighted CGPA badge */}
                  <div className="flex shrink-0 flex-col items-start rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/18 via-indigo-500/12 to-transparent px-7 py-5 lg:items-end">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-sky-200 uppercase">
                      <Award className="h-4 w-4" />
                      CGPA
                    </span>
                    <span className="text-gradient-accent mt-1.5 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                      {edu.cgpa}
                    </span>
                  </div>
                </div>

                {/* Focus Areas */}
                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/12 pt-6">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-white/12 bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-zinc-100"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
