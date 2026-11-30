import { motion } from 'framer-motion'

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050A]"
    >
      {/* Subtle architectural cyber grid */}
      <div className="cyber-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_40%,transparent_100%)]" />

      {/* Controlled ambient luminance orbs (deep navy, electric blue, subtle purple) */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          opacity: [0.22, 0.34, 0.22],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#00F0FF]/12 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 35, -25, 0],
          opacity: [0.2, 0.32, 0.2],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[38%] -right-32 h-[540px] w-[540px] rounded-full bg-[#2563EB]/16 blur-[160px]"
      />

      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -20, 30, 0],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-48 left-[15%] h-[500px] w-[500px] rounded-full bg-[#7C3AED]/15 blur-[160px]"
      />

      {/* Micro radial vignette to keep edges pure void */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_45%,#03050A_95%)]" />
    </div>
  )
}
