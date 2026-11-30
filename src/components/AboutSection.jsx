import { motion } from 'framer-motion'
import { Layers, Zap, Compass, CheckCircle2 } from 'lucide-react'

const EVOLUTION_PILLARS = [
  {
    index: '01',
    icon: Layers,
    title: 'Biological Continuity',
    description:
      'Non-destructive neural interfaces preserve organic memory pathways while expanding sensory resolution beyond human baselines.',
    metric: 'ZERO TISSUE TRAUMA',
  },
  {
    index: '02',
    icon: Zap,
    title: 'Sub-Millisecond Symbiosis',
    description:
      'Photonic cortical relays convert motor intent into mechanical actuation faster than natural peripheral nerve conduction.',
    metric: '0.42 MS RELAY',
  },
  {
    index: '03',
    icon: Compass,
    title: 'Sovereign Autonomy',
    description:
      'Encrypted on-chip cognition ensures every neural signal remains strictly local, private, and under user-first governance.',
    metric: 'ZERO-KNOWLEDGE CORE',
  },
]

const CONVERGENCE_SPECS = [
  'Biocompatible graphene-titanium micro-lattices',
  'Adaptive closed-loop proprioceptive feedback',
  'Self-calibrating synaptic drift compensation',
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#00F0FF]" />
              <span className="font-mono-tech text-xs tracking-[0.28em] text-[#00F0FF] uppercase">
                01 // Genesis Architecture
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              THE NEXT EVOLUTION
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Evolution is no longer bound to slow biological iteration. CYBORG
            bridges organic human intuition with deterministic machine
            precision.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Layout */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Visual Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="font-mono-tech mb-3 inline-flex items-center gap-2 rounded-md border border-[#2563EB]/35 bg-[#2563EB]/10 px-2.5 py-1 text-[10px] tracking-[0.2em] text-blue-300 uppercase">
                  Symbiotic Core // Diagram
                </div>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Where organic thought meets precision silicon.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                  Rather than replacing human agency, our architecture acts as
                  a silent cognitive and physical amplifier. Neural intent
                  streams directly through photonic micro-arrays into modular
                  cybernetic hardware—eliminating friction between imagination
                  and execution.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {CONVERGENCE_SPECS.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#00F0FF]"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative md:col-span-6">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#03050A]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/neural-core.jpg`}
                    alt="Biomechanical neural interface cortical mesh macro render"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050A]/85 via-transparent to-transparent" />
                  <div className="font-mono-tech absolute bottom-3 left-3 flex items-center gap-2 text-[10px] tracking-widest text-[#00F0FF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                    <span>CORTICAL MESH // 14NM LATTICE</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Highlight Stat & Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#7C3AED]/18 blur-[80px]" />

            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-purple-300 uppercase">
                Paradigm Shift
              </span>
              <div className="font-display mt-4 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                100<span className="text-[#00F0FF]">x</span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-200">
                Expansion in human-machine operational throughput
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Traditional external interfaces bottleneck human cognition to
                manual keystrokes and speech. Direct symbiotic integration
                unlocks parallel computation, instantaneous sensory telemetry,
                and superhuman structural endurance.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <div className="font-mono-tech text-[10px] tracking-wider text-slate-400">
                  POWER DRAW
                </div>
                <div className="font-display mt-1 text-lg font-semibold text-white">
                  1.8 mW
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <div className="font-mono-tech text-[10px] tracking-wider text-slate-400">
                  MTBF RATING
                </div>
                <div className="font-display mt-1 text-lg font-semibold text-[#00F0FF]">
                  40+ Years
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Architectural Pillar Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {EVOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF] transition-colors group-hover:border-[#00F0FF]/60 group-hover:bg-[#00F0FF]/20">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-500">
                    //{pillar.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#00F0FF]/90">
                    {pillar.metric}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
