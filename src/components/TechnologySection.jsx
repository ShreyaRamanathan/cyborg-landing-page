import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, Sparkles, ArrowUpRight } from 'lucide-react'

const TECHNOLOGIES = [
  {
    id: 'SYS-01',
    title: 'Neural Integration',
    subtitle: 'Bidirectional Cortical Relay',
    description:
      'High-density photonic micro-threads decode neural firing patterns in real time, establishing a non-destructive, zero-drift bridge between biological intent and digital systems.',
    icon: BrainCircuit,
    accentHex: '#00F0FF',
    borderHover: 'hover:border-[#00F0FF]/45',
    badgeClass: 'border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]',
    glowStyle: 'rgba(0, 240, 255, 0.16)',
    specs: [
      { label: 'Channels', value: '10,240' },
      { label: 'Sampling', value: '48 kHz' },
      { label: 'Biocompatibility', value: 'ISO-10993' },
    ],
    waveform: [22, 48, 34, 72, 56, 88, 62, 94, 52, 76, 40, 64],
  },
  {
    id: 'SYS-02',
    title: 'Cybernetic Enhancement',
    subtitle: 'Carbon-Titanium Actuation',
    description:
      'Forged carbon-weave musculature paired with sapphire-bearing micro-servos delivers fluid, whisper-quiet motion with closed-loop tactile and thermal feedback.',
    icon: Cpu,
    accentHex: '#3B82F6',
    borderHover: 'hover:border-[#3B82F6]/45',
    badgeClass: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]',
    glowStyle: 'rgba(59, 130, 246, 0.18)',
    specs: [
      { label: 'Response', value: '0.42 ms' },
      { label: 'Torque Ratio', value: '42:1' },
      { label: 'Chassis', value: 'Ti-6Al-4V' },
    ],
    waveform: [36, 42, 68, 64, 82, 74, 90, 84, 68, 58, 76, 48],
  },
  {
    id: 'SYS-03',
    title: 'Artificial Intelligence',
    subtitle: 'On-Chip Cognitive Co-Processor',
    description:
      'An air-gapped neuromorphic core predicts micro-movements, filters electrical noise, and continuously adapts to your unique synaptic signature without cloud dependency.',
    icon: Sparkles,
    accentHex: '#A855F7',
    borderHover: 'hover:border-[#A855F7]/45',
    badgeClass: 'border-[#A855F7]/30 bg-[#A855F7]/10 text-[#C084FC]',
    glowStyle: 'rgba(168, 85, 247, 0.18)',
    specs: [
      { label: 'Compute', value: '320 TOPS' },
      { label: 'Inference', value: 'Local Edge' },
      { label: 'Encryption', value: 'PQC-256' },
    ],
    waveform: [28, 60, 44, 54, 92, 66, 78, 88, 96, 62, 74, 82],
  },
]

export default function TechnologySection({ onOpenAccess }) {
  return (
    <section
      id="technology"
      className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#00F0FF]" />
              <span className="font-mono-tech text-xs tracking-[0.28em] text-[#00F0FF] uppercase">
                02 // Core Systems
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              BUILT ON THREE PILLARS
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Every CYBORG architecture unites neural telemetry, precision
            mechatronics, and autonomous edge intelligence into one cohesive
            stack.
          </p>
        </motion.div>

        {/* Three Signature Technology Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {TECHNOLOGIES.map((tech, idx) => {
            const Icon = tech.icon
            return (
              <motion.article
                key={tech.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className={`glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-300 ${tech.borderHover}`}
              >
                {/* Top ambient corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full opacity-50 blur-[70px] transition-opacity duration-300 group-hover:opacity-90"
                  style={{ backgroundColor: tech.glowStyle }}
                />

                <div>
                  {/* Header row */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${tech.badgeClass}`}
                    >
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <span className="font-mono-tech rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] tracking-widest text-slate-400">
                      {tech.id}
                    </span>
                  </div>

                  {/* Mini Telemetry Bar Visualizer */}
                  <div className="mt-7 flex h-12 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-[#03050A]/70 px-3 py-2.5">
                    {tech.waveform.map((height, i) => (
                      <motion.span
                        key={i}
                        initial={{ scaleY: 0.5 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.15 + i * 0.03,
                        }}
                        style={{
                          height: `${height}%`,
                          backgroundColor: tech.accentHex,
                          opacity: 0.35 + (i % 3) * 0.22,
                        }}
                        className="w-full origin-bottom rounded-t-sm transition-opacity duration-300 group-hover:opacity-95"
                      />
                    ))}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mt-6">
                    <div className="font-mono-tech text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                      {tech.subtitle}
                    </div>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-white">
                      {tech.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                      {tech.description}
                    </p>
                  </div>
                </div>

                {/* Specs Matrix + Action Footer */}
                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="grid grid-cols-3 gap-2">
                    {tech.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="font-mono-tech text-[10px] tracking-wider text-slate-500 uppercase">
                          {spec.label}
                        </div>
                        <div className="font-display mt-0.5 text-sm font-semibold text-slate-100">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onOpenAccess}
                    className="mt-6 flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium tracking-wider text-slate-200 uppercase transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
