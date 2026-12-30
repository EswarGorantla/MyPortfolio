import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, MapPin, Users } from 'lucide-react'
import { LEADERSHIP } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

export function Leadership() {
  return (
    <section id="leadership" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Leadership & Community"
          title="Leading peer learning in AI/ML & DSA."
          description="Contributing to the campus technical ecosystem through workshops and hands-on sessions."
        />

        {LEADERSHIP.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard
              spotlightColor="rgba(167, 139, 250, 0.2)"
              className="border-violet-400/28 bg-gradient-to-br from-violet-500/[0.1] via-[#121526]/75 to-transparent p-7 sm:p-9 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/38 bg-violet-500/18 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-violet-100 uppercase">
                      <Users className="h-3.5 w-3.5" />
                      Active Role
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100">
                      <Calendar className="h-3.5 w-3.5 text-sky-300" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100">
                      <MapPin className="h-3.5 w-3.5 text-sky-300" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-lg font-semibold text-sky-200">{item.organization}</p>

                  <ul className="mt-6 space-y-3.5 text-base leading-[1.7] text-zinc-100 sm:text-[17px]">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-violet-300" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right highlight pillar */}
                <div className="rounded-2xl border border-white/14 bg-black/30 p-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] text-zinc-300 uppercase">
                    Key Initiatives
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {item.topics.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-[15px] font-medium text-white"
                      >
                        <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.85)]" />
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
