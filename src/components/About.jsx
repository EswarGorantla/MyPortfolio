import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Award, Layers, Sparkles, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

const ICONS = {
  award: Award,
  sparkles: Sparkles,
  layers: Layers,
  users: Users,
}

function AnimatedStat({ value, decimals = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(prefersReduced ? value.toFixed(decimals) : '0.00')

  useEffect(() => {
    if (!inView || prefersReduced) return
    const controls = animate(0, value, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, value, decimals, prefersReduced])

  return <span ref={ref}>{prefersReduced ? value.toFixed(decimals) : display}</span>
}

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="Turning computer science fundamentals into practical projects."
          description="Hands-on learning across AI, data pipelines, problem solving, and campus leadership."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.16)"
              className="flex h-full flex-col justify-between p-7 sm:p-9 lg:p-10"
            >
              <div>
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-sky-300 uppercase">
                  Overview
                </span>
                <p className="mt-5 text-[17px] leading-[1.82] text-zinc-100 sm:text-[18px] lg:text-[19px]">
                  {PROFILE.aboutParagraph}
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-4 border-t border-white/12 pt-7 sm:grid-cols-3">
                {[
                  { label: 'Interest', value: 'AI, ML & Data Science' },
                  { label: 'Hands-On', value: 'Python, SQL & Pipelines' },
                  { label: 'Approach', value: 'Learn by Building' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5"
                  >
                    <p className="font-mono text-xs tracking-[0.12em] text-zinc-400 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Engineering Focus & CGPA Bento (no duplicate Education card!) */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {PROFILE.highlights.map((card, index) => {
              const Icon = ICONS[card.icon] || Sparkles
              const isCgpa = card.numericValue !== undefined

              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard
                    spotlightColor={
                      isCgpa ? 'rgba(56, 189, 248, 0.24)' : 'rgba(129, 140, 248, 0.18)'
                    }
                    className={`flex h-full flex-col justify-between p-6 sm:p-7 ${
                      isCgpa ? 'border-sky-400/35 bg-sky-500/[0.08]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-xs font-medium tracking-[0.12em] text-zinc-300 uppercase">
                        {card.label}
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isCgpa
                            ? 'border-sky-400/35 bg-sky-400/15 text-sky-200'
                            : 'border-white/14 bg-white/[0.06] text-indigo-200'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="mt-5">
                      {isCgpa ? (
                        <p className="text-gradient-accent font-display text-5xl font-extrabold tracking-[-0.03em]">
                          <AnimatedStat value={card.numericValue} decimals={card.decimals} />
                        </p>
                      ) : (
                        <p className="text-[20px] leading-snug font-bold text-white sm:text-[22px]">
                          {card.value}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{card.detail}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
