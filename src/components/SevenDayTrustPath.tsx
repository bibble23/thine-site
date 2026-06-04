import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { trustPath } from '../lib/content'
import { fadeUp, ease } from '../lib/motion'

// Winding path through viewBox 0 0 200 700
const PATH_D =
  'M 100 20 C 140 40, 155 80, 120 110 C 85 140, 50 170, 80 210 C 110 250, 150 270, 130 310 C 110 350, 60 370, 80 410 C 100 450, 150 460, 140 500 C 130 540, 70 555, 80 590 C 90 625, 120 650, 100 680'

// Visual positions derived from the path geometry
const DAY_POSITIONS = [
  { x: 100, y: 20 },
  { x: 80, y: 210 },
  { x: 130, y: 310 },
  { x: 80, y: 410 },
  { x: 140, y: 500 },
  { x: 80, y: 590 },
  { x: 100, y: 680 },
]

export function SevenDayTrustPath() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  const [activeDay, setActiveDay] = useState(0)
  const [titleVisible, setTitleVisible] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const pathProgress = useTransform(scrollYProgress, [0.05, 0.92], [0, 1])

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const raw = (latest - 0.05) / (0.92 - 0.05)
      const clamped = Math.max(0, Math.min(1, raw))
      const day = Math.min(6, Math.floor(clamped * 7))
      setActiveDay(day)
      if (latest > 0.02) setTitleVisible(true)
    })
  }, [scrollYProgress])

  const titleY = useTransform(scrollYProgress, [0, 0.08], [20, 0])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.06], [0, 1])

  return (
    <section id="trust" ref={sectionRef} style={{ height: '300vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 80% at 30% 50%, rgba(44,30,52,0.4) 0%, rgba(12,12,12,0.95) 60%)',
          }}
        />

        {/* Title - top area */}
        <motion.div
          ref={titleRef}
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute top-16 md:top-20 left-8 md:left-16 z-10 max-w-lg"
        >
          {/* 3-D cylinder heading — framer-motion driven by titleVisible (sticky scroll) */}
          <div style={{ perspective: '700px' }}>
            {trustPath.title.map((line, i) => (
              <motion.span
                key={i}
                initial={{ rotateX: 42 + i * 8, opacity: 0, y: 18 }}
                animate={
                  titleVisible
                    ? { rotateX: 0, opacity: 1, y: 0 }
                    : { rotateX: 42 + i * 8, opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.08 + i * 0.12,
                }}
                style={{
                  display: 'block',
                  transformOrigin: '50% 100%',
                  willChange: 'transform, opacity',
                }}
                className="font-serif text-4xl md:text-5xl text-cream leading-tight tracking-tight"
              >
                {line}
              </motion.span>
            ))}
          </div>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={titleVisible ? 'visible' : 'hidden'}
            className="mt-4 text-[13px] text-white/40 leading-relaxed whitespace-pre-line max-w-xs"
          >
            {trustPath.subtitle}
          </motion.p>
        </motion.div>

        {/* Layout: path left, panel right */}
        <div className="relative w-full flex items-center justify-center px-8 md:px-16">
          {/* SVG Path */}
          <div className="absolute left-8 md:left-24 top-12 bottom-12 w-40 md:w-56">
            <svg
              viewBox="0 0 200 700"
              className="w-full h-full"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="pathAmber" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2C1E34" />
                  <stop offset="40%" stopColor="#C79A5B" />
                  <stop offset="100%" stopColor="#F29A3F" />
                </linearGradient>
              </defs>

              {/* Base path */}
              <path d={PATH_D} stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />

              {/* Active ombré path */}
              <motion.path
                d={PATH_D}
                stroke="url(#pathAmber)"
                strokeWidth="2"
                style={{ pathLength: pathProgress }}
                fill="none"
              />

              {/* Glow dot at head of path - approximate with last active day circle */}
              {DAY_POSITIONS.map((pos, i) => {
                const isActive = i === activeDay
                const isPast = i < activeDay
                return (
                  <motion.circle
                    key={i}
                    cx={pos.x}
                    cy={pos.y}
                    r={isActive ? 5 : 3}
                    fill={isActive ? '#F29A3F' : isPast ? '#C79A5B' : '#0C0C0C'}
                    stroke={isActive ? '#F29A3F' : isPast ? 'rgba(199,154,91,0.5)' : 'rgba(255,255,255,0.1)'}
                    strokeWidth={isActive ? 0 : 1}
                    animate={{
                      opacity: i <= activeDay ? 1 : 0.2,
                      scale: isActive ? [1, 1.3, 1] : 1,
                    }}
                    transition={
                      isActive
                        ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.3, ease }
                    }
                  />
                )
              })}

              {/* Day number labels on path */}
              {DAY_POSITIONS.map((pos, i) => (
                <motion.text
                  key={i}
                  x={i % 2 === 0 ? pos.x + 12 : pos.x - 12}
                  y={pos.y + 4}
                  fill={i === activeDay ? 'rgba(242,154,63,0.9)' : 'rgba(255,255,255,0.2)'}
                  fontSize="10"
                  textAnchor={i % 2 === 0 ? 'start' : 'end'}
                  fontFamily="Inter, sans-serif"
                  animate={{ opacity: i <= activeDay ? 1 : 0.2 }}
                  transition={{ duration: 0.4, ease }}
                >
                  {i + 1}
                </motion.text>
              ))}
            </svg>
          </div>

          {/* Active day panel - right side */}
          <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 w-72 md:w-96">
            <AnimatedDayPanel day={trustPath.days[activeDay]} key={activeDay} />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5">
          {trustPath.days.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === activeDay ? 20 : 4,
                opacity: i <= activeDay ? 1 : 0.25,
                backgroundColor: i === activeDay ? '#F29A3F' : '#C79A5B',
              }}
              transition={{ duration: 0.4, ease }}
              className="h-[3px] rounded-full"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function AnimatedDayPanel({ day }: { day: (typeof trustPath.days)[number] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -30, y: -15, scale: 0.97 }}
      transition={{ duration: 0.55, ease }}
      className="relative rounded-2xl p-7 md:p-9"
      style={{
        background: 'linear-gradient(145deg, rgba(44,30,52,0.6) 0%, rgba(14,14,16,0.85) 100%)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 0 40px rgba(44,30,52,0.4)',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(242,154,63,0.4), transparent)',
        }}
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-[10px] uppercase tracking-[0.18em] text-amber-warm/60 mb-3 font-medium"
      >
        Day {day.day}
      </motion.p>

      <div className="overflow-hidden mb-4">
        <motion.h3
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.5, ease, delay: 0.08 }}
          className="font-serif text-2xl md:text-3xl text-cream leading-tight"
        >
          {day.label}
        </motion.h3>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.18 }}
        className="text-[14px] text-white/55 leading-relaxed"
      >
        {day.body}
      </motion.p>
    </motion.div>
  )
}
