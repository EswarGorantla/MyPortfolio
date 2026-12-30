import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(99, 102, 241, 0.16)',
  tilt = false,
  maxTilt = 4,
}) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const [canHoverEffects, setCanHoverEffects] = useState(false)

  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const isHovered = useMotionValue(0)

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothRotateX = useSpring(rotateX, { stiffness: 200, damping: 24, mass: 0.4 })
  const smoothRotateY = useSpring(rotateY, { stiffness: 200, damping: 24, mass: 0.4 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const update = () => setCanHoverEffects(media.matches && !prefersReduced)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [prefersReduced])

  const handlePointerMove = (e) => {
    if (!canHoverEffects || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    mouseX.set(x)
    mouseY.set(y)
    isHovered.set(1)

    if (tilt) {
      const px = x / rect.width - 0.5
      const py = y / rect.height - 0.5
      rotateX.set(-py * maxTilt * 2)
      rotateY.set(px * maxTilt * 2)
    }
  }

  const handlePointerLeave = () => {
    isHovered.set(0)
    rotateX.set(0)
    rotateY.set(0)
  }

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 68%)`

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canHoverEffects && tilt
          ? {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1100,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`glass-panel glass-panel-hover relative overflow-hidden rounded-2xl ${className}`}
    >
      {canHoverEffects && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: spotlightBg,
            opacity: isHovered,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
