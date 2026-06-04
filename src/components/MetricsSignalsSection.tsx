import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { metrics } from '../lib/content'
import { clipReveal, fadeUp, ease } from '../lib/motion'
import { ScrollCylinderHeading } from './ScrollCylinderHeading'

export function MetricsSignalsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [openGroup, setOpenGroup] = useState<string | null>('trust')

  return (
    <section id="metrics" ref={ref} className="relative py-28 md:py-40 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(44,30,52,0.3) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Title */}
        <div className="mb-16 max-w-xl">
          <ScrollCylinderHeading
            lines={metrics.title}
            className="font-serif text-4xl md:text-5xl text-cream leading-tight tracking-tight"
          />
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] gap-16 md:gap-24 items-start">
          {/* Left: signal groups */}
          <div className="space-y-1">
            {metrics.groups.map((group, i) => (
              <motion.div
                key={group.id}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                <button
                  onClick={() => setOpenGroup(openGroup === group.id ? null : group.id)}
                  className="w-full text-left group"
                >
                  <div className="flex items-center justify-between py-4 border-t border-white/[0.05]">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{
                          backgroundColor: openGroup === group.id ? '#F29A3F' : 'rgba(199,154,91,0.3)',
                          scale: openGroup === group.id ? 1 : 0.8,
                        }}
                        transition={{ duration: 0.3, ease }}
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      />
                      <span
                        className={`text-[13px] font-medium transition-colors ${
                          openGroup === group.id ? 'text-white/90' : 'text-white/50 group-hover:text-white/70'
                        }`}
                      >
                        {group.label}
                      </span>
                    </div>
                    <motion.span
                      animate={{ rotate: openGroup === group.id ? 45 : 0 }}
                      transition={{ duration: 0.25, ease }}
                      className="text-white/20 group-hover:text-white/40 transition-colors"
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence>
                  {openGroup === group.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-4 space-y-2.5">
                        {group.signals.map((signal, si) => (
                          <motion.div
                            key={signal}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, ease, delay: si * 0.06 }}
                            className="flex items-center gap-3"
                          >
                            <span className="w-1 h-px bg-amber-warm/40 flex-shrink-0" />
                            <span className="text-[12px] text-white/50 font-light">{signal}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            <div className="border-t border-white/[0.05]" />
          </div>

          {/* Right: copy + pull quote */}
          <div>
            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-[15px] text-white/50 leading-relaxed mb-16"
            >
              {metrics.body}
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="relative"
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-px"
                style={{ background: 'linear-gradient(to bottom, transparent, #C79A5B, transparent)' }}
              />
              <div className="pl-8">
                {metrics.pullQuote.map((line, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.p
                      variants={clipReveal}
                      custom={i + 4}
                      initial="hidden"
                      animate={isInView ? 'visible' : 'hidden'}
                      className="font-serif text-2xl md:text-3xl text-cream/90 leading-tight tracking-tight"
                    >
                      {line}
                    </motion.p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
