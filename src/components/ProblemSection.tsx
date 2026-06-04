import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { problem } from '../lib/content'
import { fadeUp } from '../lib/motion'
import { ScrollCylinderHeading } from './ScrollCylinderHeading'

export function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="problem"
      ref={ref}
      className="relative overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* ── Full-color background image ─────────────────────────── */}
      <img
        src="/references/trust/fingers/fingers.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{
          objectFit: 'cover',
          objectPosition: 'center 45%',
          // No filter — show the image with its actual colors
        }}
      />

      {/* Light base veil so pure white is never harsh against image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'rgba(12,12,12,0.22)' }}
      />

      {/* Directional scrim — dark where text sits (top-left + bottom),
          light where fingers are (center-right) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(
              128deg,
              rgba(12,12,12,0.82) 0%,
              rgba(12,12,12,0.60) 22%,
              rgba(12,12,12,0.18) 48%,
              rgba(12,12,12,0.08) 68%,
              rgba(12,12,12,0.25) 100%
            )
          `,
        }}
      />

      {/* Bottom scrim — keeps the lower copy readable */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: '48%',
          background: 'linear-gradient(to top, rgba(12,12,12,0.78) 0%, transparent 100%)',
        }}
      />

      {/* Thin top edge fade — blends with section above */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: '120px',
          background: 'linear-gradient(to bottom, rgba(12,12,12,0.85) 0%, transparent 100%)',
        }}
      />

      {/* ── Text content — full-height flex, heading top / copy bottom ── */}
      <div
        className="relative z-10 h-full flex flex-col justify-between max-w-7xl mx-auto px-8 md:px-16 py-20 md:py-24"
      >
        {/* Upper: main heading + subheading */}
        <div className="max-w-2xl" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.65)' }}>
          <ScrollCylinderHeading
            lines={problem.heading}
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream leading-[1.02] tracking-tight"
          />

          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="mt-6 text-[17px] md:text-lg text-white/70 leading-relaxed max-w-sm whitespace-pre-line"
          >
            {problem.subheading}
          </motion.p>
        </div>

        {/* Lower: two supporting statements */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 max-w-2xl">
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="text-[14px] text-white/60 leading-relaxed whitespace-pre-line border-l border-amber-warm/35 pl-5"
          >
            {problem.left}
          </motion.p>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="text-[14px] text-white/60 leading-relaxed whitespace-pre-line border-l border-white/[0.10] pl-5"
          >
            {problem.right}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
