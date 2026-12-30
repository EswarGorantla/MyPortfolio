import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function AmbientBackground() {
  const prefersReduced = useReducedMotion()
  const [canTrackPointer, setCanTrackPointer] = useState(false)

  const pointerX = useMotionValue(-400)
  const pointerY = useMotionValue(-400)
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 26, mass: 0.4 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 26, mass: 0.4 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const update = () => setCanTrackPointer(media.matches && !prefersReduced)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [prefersReduced])

  useEffect(() => {
    if (!canTrackPointer) return
    const handleMove = (e) => {
      pointerX.set(e.clientX - 280)
      pointerY.set(e.clientY - 280)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [canTrackPointer, pointerX, pointerY])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050507]"
    >
      {/* Top atmospheric vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% -12%, rgba(56, 78, 178, 0.22) 0%, rgba(15, 23, 42, 0.08) 45%, rgba(5, 5, 7, 0) 75%)',
        }}
      />

      {/* Floating ambient orbs */}
      <div
        className="animate-orb-a absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full opacity-30 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(59, 130, 246, 0.14) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-orb-b absolute top-[18%] -right-32 h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, rgba(79, 70, 229, 0.16) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-orb-c absolute bottom-[-160px] left-[28%] h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.35) 0%, rgba(99, 102, 241, 0.12) 55%, transparent 75%)',
        }}
      />

      {/* Architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70" />

      {/* Mouse-following ambient light on desktop */}
      {canTrackPointer && (
        <motion.div
          className="absolute h-[560px] w-[560px] rounded-full opacity-[0.14] blur-[90px]"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.65) 0%, rgba(129, 140, 248, 0.35) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Subtle fine grain noise overlay */}
      <div className="bg-noise absolute inset-0 opacity-[0.028] mix-blend-screen" />
    </div>
  )
}
