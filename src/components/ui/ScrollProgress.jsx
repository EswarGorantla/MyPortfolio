import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-[80] h-[2px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #38bdf8 0%, #818cf8 50%, #a78bfa 100%)',
        boxShadow: '0 0 12px rgba(56, 189, 248, 0.55)',
      }}
    />
  )
}
