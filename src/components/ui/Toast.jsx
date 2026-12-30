import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X } from 'lucide-react'

export function Toast({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-5 left-4 z-[100] mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-white/18 bg-[#0e1222]/95 px-5 py-3.5 text-[15px] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:right-6 sm:left-auto sm:mx-0"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
          )}
          <div className="flex-1 leading-snug">
            {toast.title && <p className="font-semibold text-white">{toast.title}</p>}
            <p className="mt-0.5 text-sm text-zinc-200">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
