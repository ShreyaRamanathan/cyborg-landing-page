import { motion } from 'framer-motion'
import { Mail, MapPin, ShieldCheck, Cpu, Radio } from 'lucide-react'
import AccessRequestForm from './AccessRequestForm'

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: 'DIRECT UPLINK',
    value: 'protocol@cyborg-systems.io',
    detail: 'Encrypted technical inquiries & research partnerships',
  },
  {
    icon: MapPin,
    label: 'RESEARCH NODE',
    value: 'Sector 07 // Core Biomechatronics Hub',
    detail: 'Hardware prototyping & neural calibration laboratories',
  },
  {
    icon: Radio,
    label: 'BRIEFING HOURS',
    value: '09:00 — 21:00 UTC',
    detail: 'Live SDK walkthroughs & architecture demonstrations',
  },
]

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#00F0FF]" />
              <span className="font-mono-tech text-xs tracking-[0.28em] text-[#00F0FF] uppercase">
                04 // Direct Uplink
              </span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              THE FUTURE IS WAITING.
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Connect with our cybernetics engineering team to request neural SDK
            access, hardware documentation, or private demonstrations.
          </p>
        </motion.div>

        {/* Two-Column Contact Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Contact Information Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-4">
              {CONTACT_CHANNELS.map((channel, idx) => {
                const Icon = channel.icon
                return (
                  <motion.div
                    key={channel.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel glass-panel-hover group rounded-2xl p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#00F0FF] transition-colors group-hover:border-[#00F0FF]/60 group-hover:bg-[#00F0FF]/20">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#00F0FF] uppercase">
                          {channel.label}
                        </div>
                        <div className="font-display mt-1 text-base font-semibold break-words text-white sm:text-lg">
                          {channel.value}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {channel.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Security Clearance Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="glass-panel rounded-2xl border border-[#00F0FF]/20 p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-emerald-400"
                  />
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-emerald-300 uppercase">
                    PQC-256 Channel Active
                  </span>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                All research submissions and hardware access requests are
                isolated inside our air-gapped verification enclave.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Access Request Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="glass-panel relative overflow-hidden rounded-3xl border border-[#00F0FF]/20 p-6 sm:p-8 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-[#00F0FF]/10 blur-[90px]"
            />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 px-3 py-1">
                <Cpu aria-hidden="true" className="h-3.5 w-3.5 text-[#00F0FF]" />
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#00F0FF] uppercase">
                  Access Request Form // Clearance
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Initiate Neural Access
              </h2>
              <p className="mt-2 mb-6 text-sm text-slate-400">
                Select your target architecture track and submit your contact
                credentials to schedule a live systems briefing.
              </p>

              <AccessRequestForm
                showMessageField={true}
                submitLabel="Submit Access Request"
                resetLabel="Send Another Request"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
