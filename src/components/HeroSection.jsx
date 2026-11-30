import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, Activity, ShieldCheck, Cpu } from 'lucide-react'

const TELEMETRY_INDICATORS = [
  { label: 'SYNAPTIC LATENCY', value: '0.42 ms', status: 'NOMINAL' },
  { label: 'NEURAL BANDWIDTH', value: '128 TB/s', status: 'ACTIVE' },
  { label: 'BIO-SYNC FIDELITY', value: '99.98%', status: 'LOCKED' },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex scroll-mt-24 items-center overflow-hidden pt-26 pb-14 sm:pt-28 sm:pb-16 lg:min-h-[820px] lg:pt-30 lg:pb-18"
    >
      {/* Subtle architectural concentric ring behind hero subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] hidden h-[680px] w-[680px] -translate-y-1/2 rounded-full border border-white/[0.04] lg:block"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-8 rounded-full border border-dashed border-[#00F0FF]/15"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-24 rounded-full border border-[#2563EB]/20"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-6">
            {/* Small Futuristic Status Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#00F0FF]/25 bg-[#070B14]/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F0FF]" />
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#00F0FF] uppercase">
                Synapse Core v4.2 // Neural Link Online
              </span>
            </motion.div>

            {/* Large Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-5xl leading-[0.98] font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              HUMANITY,
              <br />
              <span className="bg-gradient-to-r from-[#00F0FF] via-[#60A5FA] to-[#A855F7] bg-clip-text text-transparent">
                REDEFINED.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              We engineer the convergence of biological cognition and precision
              cybernetics. Direct cortical bandwidth, adaptive titanium
              actuation, and autonomous intelligence unified in a single
              symbiotic architecture.
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/technology"
                className="btn-cyber-glow group inline-flex items-center gap-2.5 rounded-xl bg-[#00F0FF] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#03050A] uppercase transition-all duration-300 hover:bg-[#5CF6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] sm:px-7"
              >
                <span>Explore Technology</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium tracking-wider text-slate-200 uppercase backdrop-blur-md transition-all duration-300 hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] sm:px-7"
              >
                <span>Discover More</span>
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#00F0FF] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

            {/* Micro Status Telemetry Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-10 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-6 sm:gap-4"
            >
              {TELEMETRY_INDICATORS.map((item) => (
                <div key={item.label} className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                    <span className="font-mono-tech truncate text-[9px] tracking-[0.08em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
                      {item.label}
                    </span>
                  </div>
                  <div className="font-display text-base font-semibold text-white sm:text-xl">
                    {item.value}
                  </div>
                  <div className="font-mono-tech text-[9px] tracking-widest text-[#00F0FF]/80 sm:text-[10px]">
                    {item.status}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Large Cinematic Cyborg Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/3.6] max-w-[600px] overflow-hidden rounded-3xl border border-white/10 bg-[#03050A]">
              {/* Primary Cyborg Render */}
              <img
                src={`${import.meta.env.BASE_URL}images/hero-cyborg.jpg`}
                alt="Next-generation humanoid cyborg with translucent optical neural circuitry"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center opacity-95 transition-transform duration-700 hover:scale-[1.02]"
              />

              {/* Edge blending vignette to merge smoothly with #03050A */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050A] via-transparent to-[#03050A]/45" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03050A]/70 via-transparent to-transparent" />

              {/* Subtle scanning beam */}
              <div className="animate-scan-beam pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#00F0FF]/12 to-transparent" />

              {/* Precision Corner HUD Brackets */}
              <span className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-[#00F0FF]/60" />
              <span className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t-2 border-r-2 border-[#00F0FF]/60" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#00F0FF]/60" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-[#00F0FF]/60" />

              {/* Top Right Live Status Pill */}
              <div className="glass-panel absolute top-4 right-4 flex items-center gap-2 rounded-xl px-3 py-1.5 sm:top-6 sm:right-6 sm:px-3.5 sm:py-2">
                <Activity aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
                <span className="font-mono-tech text-[10px] tracking-wider text-slate-200 sm:text-[11px]">
                  UNIT // MK-VII
                </span>
              </div>

              {/* Floating Bottom Telemetry Card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5 sm:right-6 sm:bottom-6 sm:left-6 sm:gap-4 sm:p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF] sm:h-10 sm:w-10">
                    <Cpu aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                      Cortex Bus
                    </div>
                    <div className="text-xs font-semibold text-white sm:text-sm">
                      10,240 Optical Channels
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 sm:px-3 sm:py-1.5">
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-mono-tech text-[10px] tracking-wider text-emerald-300 sm:text-[11px]">
                    BIO-SAFE VERIFIED
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
