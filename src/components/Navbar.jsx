import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'
import { LinkedinIcon } from './ui/BrandIcons'

export function Navbar({ activeSection, onOpenResume, onMissingLink }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border-white/18 bg-[#0b0e1a]/88 shadow-[0_20px_54px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl'
              : 'border-white/14 bg-[#0b0e1a]/65 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            className="group flex shrink-0 items-center gap-3 rounded-full pr-2 pl-1 transition-opacity hover:opacity-95"
            aria-label={`${PROFILE.name} home`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-sky-300/30 bg-gradient-to-br from-sky-400/25 via-indigo-500/25 to-violet-500/25 font-mono text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              {PROFILE.initials}
            </span>
            <span className="hidden text-base font-semibold tracking-[-0.015em] text-white sm:inline">
              Eswar<span className="text-sky-300">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.id)
                  }}
                  className={`relative rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-[15px] ${
                    isActive ? 'text-white' : 'text-zinc-200/85 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-sky-300/25 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    />
                  )}
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.socials.linkedin || '#contact'}
              target={PROFILE.socials.linkedin ? '_blank' : undefined}
              rel={PROFILE.socials.linkedin ? 'noopener noreferrer' : undefined}
              aria-label="LinkedIn profile"
              title="LinkedIn"
              onClick={(e) => {
                if (!PROFILE.socials.linkedin) {
                  e.preventDefault()
                  onMissingLink?.('LinkedIn profile')
                }
              }}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/16 bg-white/[0.06] text-zinc-100 transition-all hover:border-sky-300/45 hover:bg-white/[0.14] hover:text-white sm:inline-flex"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.08] px-4 py-2 text-sm font-medium text-white transition-all hover:border-sky-300/45 hover:bg-white/[0.14] sm:inline-flex"
            >
              <FileText className="h-4 w-4 text-sky-300" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/16 bg-white/[0.08] text-white transition-colors hover:bg-white/[0.14] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-3 mt-22 rounded-3xl border border-white/16 bg-[#0c101d]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92)] backdrop-blur-2xl"
            >
              <div className="grid grid-cols-1 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(item.id)
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-indigo-400/35 bg-indigo-500/18 text-white'
                          : 'text-zinc-100 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                      )}
                    </a>
                  )
                })}
              </div>
              <div className="mt-4 border-t border-white/12 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenResume()
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 px-4 py-3.5 text-base font-semibold text-[#06070c]"
                >
                  <FileText className="h-4.5 w-4.5" />
                  View / Download Resume
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
