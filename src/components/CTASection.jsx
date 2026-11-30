import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

export default function CTASection({ onOpenAccess }) {
  return (
    <section className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#00F0FF]/20 px-6 py-12 text-center sm:px-14 sm:py-16"
        >
          {/* Controlled orbital rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="h-[460px] w-[460px] rounded-full border border-dashed border-[#00F0FF]/15"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F0FF]/10 blur-[110px]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-4 py-1.5">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#00F0FF] uppercase">
                Symbiosis Program // 2026 Cohort
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              THE FUTURE IS WAITING.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
              Step beyond biological limits. Request early research access to
              our neural interface SDK, hardware architecture specifications,
              and live demonstrations.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenAccess}
                className="btn-cyber-glow group inline-flex cursor-pointer items-center gap-3 rounded-xl bg-[#00F0FF] px-7 py-3.5 text-sm font-semibold tracking-[0.14em] text-[#03050A] uppercase transition-all duration-300 hover:bg-[#66F7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] sm:px-8 sm:py-4"
              >
                <span>Initiate Neural Access</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              <Link
                to="/technology"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-slate-200 uppercase transition-colors hover:border-[#00F0FF]/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] sm:py-4"
              >
                <span>Review Core Stack</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
