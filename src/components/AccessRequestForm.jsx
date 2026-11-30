import { useState, useId } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export const ARCHITECTURE_TRACKS = [
  'Neural Integration',
  'Cybernetic Enhancement',
  'Artificial Intelligence',
]

export default function AccessRequestForm({
  nameInputRef,
  showMessageField = false,
  submitLabel = 'Confirm Neural Access',
  resetLabel = 'Return to Interface',
  onComplete,
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [track, setTrack] = useState(ARCHITECTURE_TRACKS[0])
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const idPrefix = useId()
  const nameId = `${idPrefix}-name`
  const emailId = `${idPrefix}-email`
  const messageId = `${idPrefix}-message`
  const trackLabelId = `${idPrefix}-track`

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setMessage('')
    onComplete?.()
  }

  if (submitted) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00F0FF]/35 bg-[#00F0FF]/12 text-[#00F0FF]">
          <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
        </div>
        <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#00F0FF] uppercase">
          TRANSMISSION CONFIRMED
        </div>
        <h3 className="font-display mt-2 text-2xl font-bold text-white">
          Access Request Registered
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Thank you, <span className="text-white">{name}</span>. Your dossier
          for <span className="text-[#00F0FF]">{track}</span> has been queued
          for <span className="text-white">{email}</span>.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-7 cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
        >
          {resetLabel}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor={nameId}
          className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-slate-300 uppercase"
        >
          Full Name
        </label>
        <input
          ref={nameInputRef}
          id={nameId}
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Aarav Mehta"
          className="w-full rounded-xl border border-white/10 bg-[#03050A]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00F0FF]/60 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={emailId}
          className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-slate-300 uppercase"
        >
          Research / Work Email
        </label>
        <input
          id={emailId}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="aarav@domain.org"
          className="w-full rounded-xl border border-white/10 bg-[#03050A]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00F0FF]/60 focus:outline-none"
        />
      </div>

      <div>
        <span
          id={trackLabelId}
          className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-slate-300 uppercase"
        >
          Primary Architecture Track
        </span>
        <div
          role="radiogroup"
          aria-labelledby={trackLabelId}
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {ARCHITECTURE_TRACKS.map((item) => {
            const checked = track === item
            return (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setTrack(item)}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                  checked
                    ? 'border-[#00F0FF]/60 bg-[#00F0FF]/15 text-[#00F0FF]'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>

      {showMessageField && (
        <div>
          <label
            htmlFor={messageId}
            className="font-mono-tech mb-1.5 block text-[11px] tracking-wider text-slate-300 uppercase"
          >
            Mission Brief / Inquiry (Optional)
          </label>
          <textarea
            id={messageId}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share research objectives, hardware specs, or collaboration timeline..."
            className="w-full resize-none rounded-xl border border-white/10 bg-[#03050A]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00F0FF]/60 focus:outline-none"
          />
        </div>
      )}

      <button
        type="submit"
        className="btn-cyber-glow mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00F0FF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#03050A] uppercase transition-all hover:bg-[#62F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
      >
        <span>{submitLabel}</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  )
}
