import { motion } from 'framer-motion'
import { BadgeCheck, Calendar } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning & verified coursework."
          description="Structured programs completed across AI, data analysis, Python development, and core algorithms."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <SpotlightCard
                spotlightColor="rgba(129, 140, 248, 0.16)"
                className="flex w-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-200">
                      <BadgeCheck className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 font-mono text-xs font-medium tracking-[0.06em] text-zinc-200 uppercase">
                      {cert.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl leading-snug font-bold text-white sm:text-[22px]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-base text-zinc-200">
                    {cert.issuer}
                    <span className="text-zinc-400"> · {cert.platform}</span>
                  </p>
                </div>

                <div className="mt-6 flex items-center border-t border-white/12 pt-5">
                  <span className="inline-flex items-center gap-2 font-mono text-sm text-zinc-200">
                    <Calendar className="h-4 w-4 text-sky-300" />
                    {cert.date}
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
