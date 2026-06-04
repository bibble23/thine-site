import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { riskLedger } from '../lib/content'
import { clipReveal, fadeUp, ease } from '../lib/motion'

export function RiskLedgerSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section className="relative py-28 md:py-40 px-8 md:px-16 max-w-5xl mx-auto">
      <div ref={ref}>
        {/* Title */}
        <div className="mb-16">
          <div className="overflow-hidden">
            <motion.h2
              variants={clipReveal}
              custom={0}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="font-serif text-4xl md:text-5xl text-cream leading-tight tracking-tight"
            >
              {riskLedger.title}
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="mt-4 text-[15px] text-white/45 leading-relaxed whitespace-pre-line"
          >
            {riskLedger.subtitle}
          </motion.p>
        </div>

        {/* Ledger rows */}
        <div className="space-y-0">
          {riskLedger.rows.map((row, i) => (
            <motion.div
              key={row.id}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <button
                onClick={() => setExpanded(expanded === row.id ? null : row.id)}
                className="w-full text-left group"
              >
                <div
                  className={`flex items-start justify-between gap-6 py-5 transition-colors duration-200 border-t ${
                    i === 0 ? 'border-white/[0.08]' : 'border-white/[0.05]'
                  } ${expanded === row.id ? 'border-amber-warm/20' : ''}`}
                >
                  <div className="flex-1 grid grid-cols-3 gap-6">
                    <span className="text-[13px] font-medium text-white/70 group-hover:text-white/90 transition-colors">
                      {row.risk}
                    </span>
                    <span className="text-[13px] text-white/35 italic">{row.problem}</span>
                    <span
                      className={`text-[13px] leading-snug transition-colors ${
                        expanded === row.id ? 'text-amber-warm/80' : 'text-white/25'
                      }`}
                    >
                      {row.response}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: expanded === row.id ? 45 : 0 }}
                    transition={{ duration: 0.25, ease }}
                    className="text-white/20 group-hover:text-white/40 transition-colors text-lg leading-none mt-0.5 flex-shrink-0"
                  >
                    +
                  </motion.span>
                </div>
              </button>

              <AnimatePresence>
                {expanded === row.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-0">
                      <div
                        className="rounded-xl p-5 mt-1"
                        style={{
                          background: 'rgba(199,154,91,0.04)',
                          border: '1px solid rgba(199,154,91,0.1)',
                        }}
                      >
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-white/25 mb-2 font-medium">The risk</p>
                            <p className="text-[13px] text-white/55 leading-relaxed">{row.problem}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-amber-warm/50 mb-2 font-medium">The response</p>
                            <p className="text-[13px] text-white/70 leading-relaxed">{row.response}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}

          {/* Last divider */}
          <div className="border-t border-white/[0.05]" />
        </div>
      </div>
    </section>
  )
}
