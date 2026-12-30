import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, FileText, Mail, X } from 'lucide-react'
import { useEffect } from 'react'
import { PROFILE } from '../data/portfolio'
import { InteractiveButton } from './ui/InteractiveButton'

export function ResumeModal({ open, status, onClose, onDownload }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/18 bg-[#0c101e]/95 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.92)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="font-mono text-xs text-zinc-300">
                    {status === 'ready'
                      ? PROFILE.resumeFileName
                      : status === 'checking' || status === 'idle'
                        ? 'Checking resume file...'
                        : 'PDF not attached yet'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {status === 'ready' && (
                  <>
                    <InteractiveButton
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Tab
                    </InteractiveButton>
                    <InteractiveButton variant="primary" size="sm" onClick={onDownload}>
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </InteractiveButton>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {status === 'ready' ? (
                <iframe
                  title={`${PROFILE.name} Resume PDF`}
                  src={`${PROFILE.resumeUrl}#view=FitH`}
                  className="h-[68vh] w-full rounded-2xl border border-white/10 bg-zinc-950"
                />
              ) : status === 'checking' ? (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-sm text-zinc-400">
                  <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-sky-300" />
                  <span>Loading resume preview...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <FileText className="h-6 w-6" />
                  </span>
                  <h4 className="mt-5 text-xl font-bold text-white">
                    Resume PDF ready to link
                  </h4>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-zinc-200">
                    No fake resume has been generated. Place your actual PDF at{' '}
                    <code className="rounded bg-white/[0.12] px-2 py-0.5 font-mono text-sm text-sky-200">
                      public/resume.pdf
                    </code>{' '}
                    and both View and Download buttons will serve it directly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <InteractiveButton
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        'Request for Resume — Eswar Chowdary Gorantla',
                      )}`}
                      variant="primary"
                      size="md"
                    >
                      <Mail className="h-4 w-4" />
                      Request Resume via Email
                    </InteractiveButton>
                    <InteractiveButton variant="secondary" size="md" onClick={onClose}>
                      Close
                    </InteractiveButton>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
