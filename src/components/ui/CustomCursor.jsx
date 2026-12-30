import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 320, damping: 32, mass: 0.35 })
  const ringY = useSpring(y, { stiffness: 320, damping: 32, mass: 0.35 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const update = () => setEnabled(media.matches && !prefersReduced)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [prefersReduced])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
      const target = e.target
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"], [data-cursor="pointer"]'),
      )
      setInteractive(isInteractive)
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [enabled, visible, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-sky-300/35 bg-sky-400/5"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : interactive ? 1.55 : 1,
          borderColor: interactive ? 'rgba(129, 140, 248, 0.55)' : 'rgba(125, 211, 252, 0.3)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-200"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 12px rgba(56, 189, 248, 0.9)',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.6 : interactive ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </div>
  )
}
