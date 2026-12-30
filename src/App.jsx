import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Leadership } from './components/Leadership'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeModal } from './components/ResumeModal'
import { Skills } from './components/Skills'
import { AmbientBackground } from './components/ui/AmbientBackground'
import { CustomCursor } from './components/ui/CustomCursor'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Toast } from './components/ui/Toast'
import { NAV_ITEMS, PROFILE } from './data/portfolio'

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [resumeStatus, setResumeStatus] = useState('idle') // 'idle' | 'checking' | 'ready' | 'missing'
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((payload) => {
    setToast(payload)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 4200)
  }, [])

  const handleMissingLink = useCallback(
    (label) => {
      showToast({
        tone: 'info',
        title: `${label} pending`,
        message: 'Add the real URL in src/data/portfolio.js to activate this external link.',
      })
    },
    [showToast],
  )

  // Check whether public/resume.pdf is actually present and valid PDF
  const checkResumeAvailability = useCallback(async () => {
    try {
      const response = await fetch(PROFILE.resumeUrl, { method: 'HEAD', cache: 'no-store' })
      const contentType = response.headers.get('content-type') || ''
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        setResumeStatus('ready')
        return true
      }
      setResumeStatus('missing')
      return false
    } catch {
      setResumeStatus('missing')
      return false
    }
  }, [])

  const handleOpenResume = useCallback(async () => {
    setResumeOpen(true)
    setResumeStatus('checking')
    await checkResumeAvailability()
  }, [checkResumeAvailability])

  const handleDownloadResume = useCallback(async () => {
    const isAvailable = resumeStatus === 'ready' ? true : await checkResumeAvailability()
    if (!isAvailable) {
      setResumeOpen(true)
      return
    }
    const anchor = document.createElement('a')
    anchor.href = PROFILE.resumeUrl
    anchor.download = PROFILE.resumeFileName
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    showToast({
      tone: 'success',
      title: 'Download started',
      message: PROFILE.resumeFileName,
    })
  }, [resumeStatus, checkResumeAvailability, showToast])

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-zinc-100">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>

        <AmbientBackground />
        <CustomCursor />
        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          onOpenResume={handleOpenResume}
          onMissingLink={handleMissingLink}
        />

        <main>
          <Hero
            onDownloadResume={handleDownloadResume}
            onOpenResume={handleOpenResume}
            onMissingLink={handleMissingLink}
          />
          <About />
          <Skills />
          <Projects onMissingLink={handleMissingLink} />
          <Education />
          <Certifications />
          <Leadership />
          <Contact onNotify={showToast} onMissingLink={handleMissingLink} />
        </main>

        <Footer />

        <ResumeModal
          open={resumeOpen}
          status={resumeStatus}
          onClose={() => setResumeOpen(false)}
          onDownload={handleDownloadResume}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  )
}

export default App
