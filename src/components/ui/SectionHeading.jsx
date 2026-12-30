import { motion } from 'framer-motion'

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 flex max-w-3xl flex-col gap-4 sm:mb-16 ${alignment}`}
    >
      <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-300/25 bg-sky-400/[0.08] px-4 py-1.5 font-mono text-xs font-medium tracking-[0.14em] text-sky-200 uppercase sm:text-[13px]">
        <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] xl:text-[3rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-[1.7] text-zinc-200/90 sm:text-[17px] lg:text-[18px]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
