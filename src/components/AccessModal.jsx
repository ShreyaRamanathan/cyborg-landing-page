import { useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Cpu } from 'lucide-react'
import AccessRequestForm from './AccessRequestForm'

export default function AccessModal({ isOpen, onClose }) {
  const nameInputRef = useRef(null)

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus()
    }, 50)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, handleClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050A]/80 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="glass-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#00F0FF]/25 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-colors hover:border-[#00F0FF]/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-3 py-1">
              <Cpu aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#00F0FF] uppercase">
                Early Access // Clearance Request
              </span>
            </div>

            <h3
              id="modal-title"
              className="font-display text-2xl font-bold text-white"
            >
              Explore the CYBORG Platform
            </h3>
            <p className="mt-2 mb-6 text-sm text-slate-400">
              Register for technical briefings, neural SDK previews, and live
              hardware demonstrations.
            </p>

            <AccessRequestForm
              nameInputRef={nameInputRef}
              onComplete={handleClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
