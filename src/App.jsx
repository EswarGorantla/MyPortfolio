import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { AmbientBackground } from './components/ui/AmbientBackground'
import { CustomCursor } from './components/ui/CustomCursor'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Toast } from './components/ui/Toast'
import { NAV_ITEMS, PROFILE } from './data/portfolio'

// Lazy-load below-the-fold sections & modal to keep initial paint fast
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })))
const Skills = lazy(() => import('./components/Skills').then((m) => ({ default: m.Skills })))
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })))
const Education = lazy(() =>
  import('./components/Education').then((m) => ({ default: m.Education })),
)
const Certifications = lazy(() =>
  import('./components/Certifications').then((m) => ({ default: m.Certifications })),
)
const Leadership = lazy(() =>
  import('./components/Leadership').then((m) => ({ default: m.Leadership })),
)
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })))
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })))
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })),
)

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

  // Track active section while scrolling, observing lazy-mounted sections as they appear
  useEffect(() => {
    const observed = new Set()
    const sectionIds = NAV_ITEMS.map((item) => item.id)

    const intersectionObserver = new IntersectionObserver(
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

    const observeSections = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el && !observed.has(el)) {
          observed.add(el)
          intersectionObserver.observe(el)
        }
      })
    }

    observeSections()
    const mutationObserver = new MutationObserver(observeSections)
    const mainEl = document.querySelector('main')
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true })
    }

    return () => {
      mutationObserver.disconnect()
      intersectionObserver.disconnect()
    }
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
          <Suspense fallback={null}>
            <About />
            <Skills />
            <Projects onMissingLink={handleMissingLink} />
            <Education />
            <Certifications />
            <Leadership />
            <Contact onNotify={showToast} onMissingLink={handleMissingLink} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {resumeOpen && (
          <Suspense fallback={null}>
            <ResumeModal
              open={resumeOpen}
              status={resumeStatus}
              onClose={() => setResumeOpen(false)}
              onDownload={handleDownloadResume}
            />
          </Suspense>
        )}

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  )
}

export default App
