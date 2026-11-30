import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Activity,
  Lock,
  Radio,
  Sliders,
  Gauge,
  Shield,
  Waves,
} from 'lucide-react'

const CONSOLE_MODES = [
  {
    id: 'neural',
    label: 'Neural Sync',
    code: 'MODE // 01',
    headline: 'Photonic Cortical Mapping',
    summary:
      'Real-time bidirectional decoding transforms raw synaptic spikes into deterministic command vectors with sub-millisecond stability.',
    image: `${import.meta.env.BASE_URL}images/neural-core.jpg`,
    imageAlt: 'Biomechanical neural cortex lattice visualization',
    telemetry: [
      { name: 'Signal-to-Noise', value: '48.6 dB' },
      { name: 'Active Nodes', value: '10,240' },
      { name: 'Drift Error', value: '< 0.01%' },
    ],
    bars: [65, 82, 48, 92, 74, 88, 56, 95, 70, 84, 62, 90],
  },
  {
    id: 'kinetic',
    label: 'Kinetic Core',
    code: 'MODE // 02',
    headline: 'Articulated Carbon-Titanium Actuation',
    summary:
      'Precision gyroscopic joints and woven carbon-fiber tendons replicate natural human dexterity while multiplying sustained load capacity.',
    image: `${import.meta.env.BASE_URL}images/cyber-chassis.jpg`,
    imageAlt: 'Cybernetic forearm and articulated hand assembly',
    telemetry: [
      { name: 'Grip Precision', value: '0.02 mm' },
      { name: 'Peak Torque', value: '185 Nm' },
      { name: 'Tactile Sensors', value: '1,440' },
    ],
    bars: [48, 60, 84, 72, 96, 80, 68, 90, 86, 62, 78, 92],
  },
  {
    id: 'cognitive',
    label: 'Cognitive Mesh',
    code: 'MODE // 03',
    headline: 'Air-Gapped Neuromorphic Co-Processing',
    summary:
      'Zero-latency edge inference predicts kinetic trajectories and harmonizes sensory streams without ever transmitting biometric data off-device.',
    image: `${import.meta.env.BASE_URL}images/hero-cyborg.jpg`,
    imageAlt: 'Humanoid cyborg cognitive profile render',
    telemetry: [
      { name: 'Edge Compute', value: '320 TOPS' },
      { name: 'Encryption', value: 'PQC-256' },
      { name: 'Thermal Envelope', value: '36.6 C' },
    ],
    bars: [78, 54, 88, 66, 74, 94, 82, 60, 92, 76, 86, 70],
  },
]

const ANIMATED_STATS = [
  { target: 0.4, decimals: 1, suffix: ' ms', label: 'Synaptic Latency' },
  { target: 99.98, decimals: 2, suffix: '%', label: 'Signal Fidelity' },
  { target: 10240, decimals: 0, suffix: '+', label: 'Cortical Channels' },
  { target: 42, decimals: 0, suffix: 'x', label: 'Actuation Precision' },
]

const STORY_CARDS = [
  {
    icon: Waves,
    title: 'Closed-Loop Haptics',
    text: 'Sub-millimeter pressure and thermal arrays stream texture directly back to sensory pathways.',
  },
  {
    icon: Lock,
    title: 'Hardware-Isolated Vault',
    text: 'Neural keys never leave the enclave. Biometric signatures stay mathematically air-gapped.',
  },
  {
    icon: Gauge,
    title: 'Adaptive Load Balancing',
    text: 'Dynamic power routing shifts compute between cognitive and motor buses instantaneously.',
  },
  {
    icon: Shield,
    title: 'Failsafe Mechanical Lock',
    text: 'Autonomous micro-breakers halt kinetic force within 200 microseconds of anomaly detection.',
  },
]

function AnimatedStatNumber({ target, decimals, suffix }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(target)
      return
    }
    const duration = 1400
    const startTime = performance.now()
    let frameId

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(target * eased)
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target])

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString()

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  )
}

export default function FeaturesSection() {
  const [activeModeId, setActiveModeId] = useState('kinetic')
  const [subsystems, setSubsystems] = useState({
    adaptiveFilter: true,
    hapticFeedback: true,
    quantumVault: true,
  })

  const activeMode =
    CONSOLE_MODES.find((m) => m.id === activeModeId) || CONSOLE_MODES[0]

  const toggleSubsystem = (key) => {
    setSubsystems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section
      id="features"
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
                03 // Interactive Telemetry
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              ENGINEERED FOR SYMBIOSIS
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Inspect live operating modes across our cortical interface, kinetic
            chassis, and edge cognitive engine.
          </p>
        </motion.div>

        {/* Interactive Futuristic Console Interface */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="glass-panel overflow-hidden rounded-3xl border border-white/10"
        >
          {/* Console Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#050912]/85 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]" />
              <span className="font-mono-tech text-xs tracking-[0.2em] text-slate-200 uppercase">
                CYBORG // DIAGNOSTIC CONSOLE v4.2
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono-tech text-[11px] text-slate-400">
                BUS STATUS:{' '}
                <span className="text-emerald-400">SYNCHRONIZED</span>
              </span>
              <span className="font-mono-tech hidden text-[11px] text-slate-500 sm:inline">
                |
              </span>
              <span className="font-mono-tech hidden text-[11px] text-[#00F0FF] sm:inline">
                {activeMode.code}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Controls & Mode Selector */}
            <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <div className="font-mono-tech mb-4 flex items-center gap-2 text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  <Sliders aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>Select Operating Matrix</span>
                </div>

                {/* Interactive Mode Tabs */}
                <div
                  role="tablist"
                  aria-label="Diagnostic Console Operating Modes"
                  className="space-y-2.5"
                >
                  {CONSOLE_MODES.map((mode) => {
                    const isSelected = mode.id === activeModeId
                    return (
                      <button
                        key={mode.id}
                        id={`tab-${mode.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="console-viewport"
                        onClick={() => setActiveModeId(mode.id)}
                        className={`group flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                          isSelected
                            ? 'border-[#00F0FF]/55 bg-[#00F0FF]/10 shadow-[0_0_24px_-8px_rgba(0,240,255,0.45)]'
                            : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div>
                          <div className="font-mono-tech text-[10px] tracking-[0.2em] text-slate-400">
                            {mode.code}
                          </div>
                          <div
                            className={`font-display mt-0.5 text-base font-semibold ${
                              isSelected ? 'text-[#00F0FF]' : 'text-white'
                            }`}
                          >
                            {mode.label}
                          </div>
                        </div>
                        <Radio
                          aria-hidden="true"
                          className={`h-4 w-4 transition-colors ${
                            isSelected
                              ? 'text-[#00F0FF]'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>

                {/* Active Mode Narrative */}
                <div className="mt-7">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {activeMode.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                    {activeMode.summary}
                  </p>
                </div>
              </div>

              {/* Interactive Subsystem Toggles */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="font-mono-tech mb-3 text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                  Live Subsystem Overrides
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { key: 'adaptiveFilter', label: 'Noise Filter' },
                    { key: 'hapticFeedback', label: 'Haptic Loop' },
                    { key: 'quantumVault', label: 'PQC Vault' },
                  ].map((item) => {
                    const enabled = subsystems[item.key]
                    return (
                      <button
                        key={item.key}
                        type="button"
                        aria-pressed={enabled}
                        onClick={() => toggleSubsystem(item.key)}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                          enabled
                            ? 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]'
                            : 'border-white/10 bg-white/[0.02] text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-[9px] tracking-wider uppercase">
                            {enabled ? 'ON' : 'STBY'}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              enabled ? 'bg-[#00F0FF]' : 'bg-slate-600'
                            }`}
                          />
                        </div>
                        <div className="mt-1 text-xs font-medium text-white">
                          {item.label}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Interactive Visual Viewport */}
            <div
              id="console-viewport"
              role="tabpanel"
              aria-labelledby={`tab-${activeMode.id}`}
              aria-live="polite"
              className="relative flex flex-col justify-between bg-[#03050A]/75 p-6 sm:p-8 lg:col-span-7"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#03050A]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMode.id}
                    src={activeMode.image}
                    alt={activeMode.imageAlt}
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className={`h-full w-full ${
                      activeMode.id === 'cognitive'
                        ? 'object-cover object-center'
                        : 'object-contain object-center'
                    }`}
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050A] via-transparent to-[#03050A]/30" />

                {/* Precision Corner Reticle */}
                <div className="pointer-events-none absolute inset-4 border border-white/[0.06]" />
                <div className="glass-panel absolute top-4 left-4 flex items-center gap-2 rounded-lg px-3 py-1.5">
                  <Activity aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span className="font-mono-tech text-[10px] tracking-widest text-slate-200 uppercase">
                    {activeMode.label} // LIVE STREAM
                  </span>
                </div>

                {/* Live Animated Waveform Overlay */}
                <div className="glass-panel absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-xl p-3.5">
                  <div className="flex h-8 flex-1 items-end gap-1">
                    {activeMode.bars.map((val, idx) => {
                      const activeScale = subsystems.adaptiveFilter
                        ? val
                        : Math.max(25, val - 20)
                      return (
                        <motion.div
                          key={`${activeMode.id}-${idx}`}
                          animate={{
                            height: `${activeScale}%`,
                            opacity: subsystems.hapticFeedback ? 1 : 0.45,
                          }}
                          transition={{
                            duration: 0.45,
                            delay: idx * 0.025,
                          }}
                          className="w-full rounded-t-sm bg-gradient-to-t from-[#2563EB] to-[#00F0FF]"
                        />
                      )
                    })}
                  </div>
                  <div className="hidden shrink-0 border-l border-white/10 pl-4 sm:block">
                    <div className="font-mono-tech text-[10px] text-slate-400">
                      HAPTIC // ENCLAVE
                    </div>
                    <div className="font-mono-tech text-xs text-[#00F0FF]">
                      {subsystems.hapticFeedback ? 'CLOSED' : 'PASSIVE'} /{' '}
                      {subsystems.quantumVault ? 'LOCKED' : 'AUDIT'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Telemetry Readout Row */}
              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                {activeMode.telemetry.map((metric) => (
                  <div
                    key={metric.name}
                    className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 sm:px-4 sm:py-3"
                  >
                    <div className="font-mono-tech truncate text-[9px] tracking-wider text-slate-400 uppercase sm:text-[10px]">
                      {metric.name}
                    </div>
                    <div className="font-display mt-1 text-base font-semibold text-white sm:text-xl">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated Statistics Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ANIMATED_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 text-center sm:text-left"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-[#00F0FF] sm:text-4xl">
                <AnimatedStatNumber
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <div className="font-mono-tech mt-2 text-xs tracking-[0.16em] text-slate-300 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hover-Responsive Visual Storytelling Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STORY_CARDS.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-5"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#00F0FF] transition-colors group-hover:border-[#00F0FF]/45 group-hover:bg-[#00F0FF]/12">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h4 className="font-display text-base font-semibold text-white">
                  {card.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {card.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
