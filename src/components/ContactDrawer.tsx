import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { contact } from '../lib/content'
import { ease } from '../lib/motion'
import { ParticleField } from './ParticleField'

interface ContactDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
      setTimeout(() => closeRef.current?.focus(), 100)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Built for Thine"
            initial={{ opacity: 0, x: 80, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.98 }}
            transition={{ duration: 0.45, ease }}
            className="fixed right-4 md:right-8 top-4 bottom-4 z-[70] w-full max-w-md md:max-w-lg rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: 'linear-gradient(145deg, rgba(44,30,52,0.85) 0%, rgba(12,12,12,0.95) 60%)',
              border: '1px solid rgba(255,255,255,0.07)',
              boxShadow: '0 0 80px rgba(199,154,91,0.08), 0 40px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Particle background */}
            <div className="absolute inset-0 opacity-70">
              <ParticleField />
            </div>

            {/* Amber edge light */}
            <div
              className="absolute top-0 left-0 right-0 h-px pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(242,154,63,0.5), rgba(199,154,91,0.3), transparent)',
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full p-8 md:p-10 overflow-y-auto">
              {/* Close */}
              <div className="flex justify-end mb-8">
                <button
                  ref={closeRef}
                  onClick={onClose}
                  className="liquid-glass w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white/80 transition-colors text-sm"
                >
                  x
                </button>
              </div>

              {/* Title */}
              <div className="overflow-hidden mb-8">
                <motion.h2
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.6, ease, delay: 0.1 }}
                  className="font-serif text-3xl md:text-4xl text-cream leading-tight"
                >
                  {contact.title}
                </motion.h2>
              </div>

              {/* Body paragraphs */}
              <div className="space-y-5 mb-10">
                {contact.body.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.18 + i * 0.1 }}
                    className="text-[14px] text-white/60 leading-relaxed"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Divider */}
              <div
                className="h-px mb-8"
                style={{ background: 'linear-gradient(90deg, rgba(199,154,91,0.2), transparent)' }}
              />

              {/* Signoff */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease, delay: 0.45 }}
                className="mb-8"
              >
                <p className="text-white/90 font-medium text-[15px]">{contact.signoff}</p>
                <p className="text-[12px] text-white/35 mt-1">{contact.role}</p>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.55 }}
                className="mt-auto flex flex-col gap-3"
              >
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, rgba(199,154,91,0.15), rgba(242,154,63,0.08))',
                    border: '1px solid rgba(199,154,91,0.2)',
                  }}
                >
                  <span className="text-[15px] font-medium text-white/85 group-hover:text-white transition-colors">
                    {contact.cta}
                  </span>
                  <span className="text-amber-warm/70 group-hover:text-amber-warm transition-colors text-lg">
                    →
                  </span>
                </a>

                <p className="text-[11px] text-white/25 text-center">{contact.email}</p>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
