import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { openLoops } from '../lib/content'
import { fadeUp, ease } from '../lib/motion'
import { ScrollCylinderHeading } from './ScrollCylinderHeading'

const CONNECTOR_PATHS = [
  // left branches connect to center
  'M 120 200 C 200 200, 280 250, 380 250',
  'M 120 320 C 200 320, 280 270, 380 260',
  'M 120 440 C 200 440, 280 300, 380 280',
  // right branches
  'M 640 200 C 560 200, 480 250, 380 250',
  'M 640 320 C 560 320, 480 270, 380 265',
]

const LEFT_BRANCHES = openLoops.branches.filter((b) => b.side === 'left')
const RIGHT_BRANCHES = openLoops.branches.filter((b) => b.side === 'right')

export function OpenLoopsMapSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="open-loops" ref={ref} className="relative min-h-screen py-28 overflow-hidden">
      {/* Atmospheric background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(44,30,52,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Title */}
        <div className="mb-20">
          <ScrollCylinderHeading
            lines={[openLoops.title]}
            className="font-serif text-4xl md:text-6xl text-cream tracking-tight"
          />
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="mt-5 text-[15px] text-white/45 leading-relaxed max-w-lg whitespace-pre-line"
          >
            {openLoops.body}
          </motion.p>
        </div>

        {/* Map layout */}
        <div className="relative flex items-center justify-between gap-4 min-h-[500px]">
          {/* Left branches */}
          <div className="flex flex-col gap-10 w-52 flex-shrink-0">
            {LEFT_BRANCHES.map((branch, i) => (
              <motion.div
                key={branch.id}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                onHoverStart={() => setHoveredId(branch.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="cursor-default"
              >
                <BranchNode branch={branch} active={hoveredId === branch.id} delay={i * 0.12} />
              </motion.div>
            ))}
          </div>

          {/* Center safe zone */}
          <div className="flex-1 flex items-center justify-center relative min-h-[400px]">
            {/* SVG connectors */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              viewBox="0 0 760 500"
              fill="none"
            >
              <defs>
                <linearGradient id="connGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(199,154,91,0.15)" />
                  <stop offset="100%" stopColor="rgba(199,154,91,0.04)" />
                </linearGradient>
                <linearGradient id="connGradR" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="rgba(199,154,91,0.15)" />
                  <stop offset="100%" stopColor="rgba(199,154,91,0.04)" />
                </linearGradient>
              </defs>
              {CONNECTOR_PATHS.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  stroke={i < 3 ? 'url(#connGrad)' : 'url(#connGradR)'}
                  strokeWidth="0.8"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.2, ease, delay: 0.6 + i * 0.1 }}
                />
              ))}
            </svg>

            {/* Center label */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.4 }}
              className="liquid-glass rounded-2xl px-8 py-6 text-center relative z-10 max-w-[220px]"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-amber-warm/70 mb-2 font-medium">
                {openLoops.centerLabel.title}
              </p>
              <p className="text-[12px] text-white/50 leading-relaxed">
                {openLoops.centerLabel.subtitle}
              </p>

              {/* Amber pulse */}
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-2 rounded-2xl pointer-events-none"
                style={{ border: '1px solid rgba(199,154,91,0.15)' }}
              />
            </motion.div>
          </div>

          {/* Right branches */}
          <div className="flex flex-col gap-10 w-52 flex-shrink-0 items-end">
            {RIGHT_BRANCHES.map((branch, i) => (
              <motion.div
                key={branch.id}
                variants={fadeUp}
                custom={i + 3}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                onHoverStart={() => setHoveredId(branch.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="cursor-default text-right"
              >
                <BranchNode branch={branch} active={hoveredId === branch.id} delay={i * 0.12} right />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

interface BranchNodeProps {
  branch: (typeof openLoops.branches)[number]
  active: boolean
  delay: number
  right?: boolean
}

function BranchNode({ branch, active, right }: BranchNodeProps) {
  return (
    <motion.div
      animate={{ y: active ? 0 : [0, -4, 0] }}
      transition={
        active
          ? { duration: 0.2 }
          : { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 2 }
      }
      className={`flex flex-col gap-1 ${right ? 'items-end' : 'items-start'}`}
    >
      <span className="text-[11px] font-medium text-white/70 hover:text-white/90 transition-colors">
        {branch.label}
      </span>
      <span className="text-[11px] text-white/35 leading-snug">{branch.body}</span>

      <motion.div
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 4 }}
        transition={{ duration: 0.25, ease }}
        className={`mt-1 space-y-0.5 ${right ? 'items-end' : 'items-start'} flex flex-col`}
      >
        {branch.examples.map((ex) => (
          <span
            key={ex}
            className="text-[10px] text-amber-warm/70 font-light italic"
          >
            {ex}
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}
