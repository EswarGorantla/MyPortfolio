import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function InteractiveButton({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  ariaLabel,
  disabled = false,
}) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const [canMagnet, setCanMagnet] = useState(false)
  const [ripples, setRipples] = useState([])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.3 })
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.3 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const update = () => setCanMagnet(magnetic && media.matches && !prefersReduced)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [magnetic, prefersReduced])

  const handlePointerMove = (e) => {
    if (!canMagnet || !ref.current || disabled) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * 0.16)
    y.set(relY * 0.18)
  }

  const handlePointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  const triggerRipple = (e) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const sizePx = Math.max(rect.width, rect.height) * 0.9
    const rippleX = e.clientX ? e.clientX - rect.left : rect.width / 2
    const rippleY = e.clientY ? e.clientY - rect.top : rect.height / 2
    const id = Date.now() + Math.random()
    setRipples((prev) => [...prev, { id, x: rippleX, y: rippleY, size: sizePx }])
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id))
    }, 620)
  }

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault()
      return
    }
    triggerRipple(e)
    onClick?.(e)
  }

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-[border-color,background-color,box-shadow,color] duration-300 select-none cursor-pointer active:scale-[0.97]'

  const variants = {
    primary:
      'bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 text-[#06070c] font-semibold shadow-[0_10px_30px_-10px_rgba(99,102,241,0.55)] hover:shadow-[0_14px_38px_-10px_rgba(56,189,248,0.62)]',
    secondary:
      'bg-white/[0.08] text-white border border-white/20 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-white/[0.14] hover:border-indigo-300/45 hover:text-white',
    ghost:
      'bg-white/[0.03] text-zinc-100 border border-white/15 hover:bg-white/[0.09] hover:border-white/28 hover:text-white',
  }

  const sizes = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-7 py-3.5 text-base',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`

  const innerContent = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="ripple-dot"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.97 }}
        className={classes}
      >
        {innerContent}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={classes}
    >
      {innerContent}
    </motion.button>
  )
}
