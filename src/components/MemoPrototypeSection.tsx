import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ease } from '../lib/motion'
import { ScrollCylinderHeading } from './ScrollCylinderHeading'

// Actual files in public/references/memo/
const CATEGORIES = [
  {
    id: 'people',
    label1: 'People',
    label2: 'you owe',
    image: '/references/memo/people-you-owe.jpeg',
  },
  {
    id: 'ideas',
    label1: 'Ideas',
    label2: 'returned',
    image: '/references/memo/ideas-returned.jpeg',
  },
  {
    id: 'decisions',
    label1: 'Decisions',
    label2: 'still open',
    // filename has a typo + space — encode space as %20
    image: '/references/memo/decsion-still%20open.jpeg',
  },
  {
    id: 'energy',
    label1: 'Energy',
    label2: 'map',
    image: '/references/memo/energy-map.jpeg',
  },
  {
    id: 'future',
    label1: 'Future-you',
    label2: 'note',
    image: '/references/memo/future-you.jpeg',
  },
]

const N = CATEGORIES.length
const STEP = (2 * Math.PI) / N
const RADIUS_X = 310  // horizontal orbit radius in px
const CARD_W = 380    // active card width in px
const CARD_H = 480    // card height in px

function orbit(cardIdx: number, activeIdx: number) {
  const raw = ((cardIdx - activeIdx) % N + N) % N
  const diff = raw > N / 2 ? raw - N : raw
  const θ = diff * STEP

  const sinA = Math.sin(θ)
  const cosA = Math.cos(θ)

  const x = sinA * RADIUS_X
  const depth = (cosA + 1) / 2 // 0 = back, 1 = front

  const scale   = 0.58 + 0.42 * depth
  const opacity = 0.12 + 0.88 * depth
  const blur    = depth < 0.42 ? ((0.42 - depth) / 0.42) * 5 : 0
  const zIndex  = Math.round(depth * 100)

  return { x, scale, opacity, blur, zIndex }
}

export function MemoPrototypeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const id = setInterval(() => setActiveIndex(i => (i + 1) % N), 3400)
    return () => clearInterval(id)
  }, [isInView, tick])

  function advance(i: number) {
    setActiveIndex(i)
    setTick(t => t + 1)
  }

  const active = CATEGORIES[activeIndex]

  return (
    <section id="memo" ref={ref} className="relative overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Subtle amber glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 62% 50%, rgba(199,154,91,0.05) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 py-28 md:py-40">
        {/* Heading via cylinder reveal */}
        <div className="mb-6 max-w-xl">
          <ScrollCylinderHeading
            lines={['Your Week, According to Thine']}
            className="font-serif text-4xl md:text-5xl text-cream leading-tight tracking-tight"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.65, ease, delay: 0.22 }}
          className="mb-20 text-[15px] text-white/45 leading-relaxed max-w-xl"
        >
          A weekly reflection that starts useful before it gets intimate.
        </motion.p>

        {/* Orbit area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          {/* Category label — editorial, kinetic, prominent */}
          <div className="mb-10 text-center" style={{ minHeight: '88px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center gap-1"
              >
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontWeight: 800,
                    fontSize: '11px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(242,179,94,0.6)',
                  }}
                >
                  {active.label1}
                </span>
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontWeight: 800,
                    fontSize: '40px',
                    lineHeight: 1,
                    color: '#F2B35E',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {active.label2}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-D orbit stage */}
          <div
            className="relative"
            style={{
              width: '100%',
              maxWidth: '980px',
              height: `${CARD_H + 100}px`,
            }}
          >
            {CATEGORIES.map((cat, i) => {
              const { x, scale, opacity, blur, zIndex } = orbit(i, activeIndex)
              const isActive = i === activeIndex

              return (
                <button
                  key={cat.id}
                  onClick={() => advance(i)}
                  aria-label={`${cat.label1} ${cat.label2}`}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: `${CARD_W}px`,
                    marginLeft: `-${CARD_W / 2}px`,
                    marginTop: `-${CARD_H / 2}px`,
                    transform: `translateX(${x}px) scale(${scale})`,
                    opacity,
                    filter: blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none',
                    zIndex,
                    transition:
                      'transform 0.88s cubic-bezier(0.25, 0.1, 0.25, 1), opacity 0.88s ease, filter 0.88s ease',
                    cursor: isActive ? 'default' : 'pointer',
                  }}
                  className="focus-visible:outline-none"
                >
                  <CardImage
                    src={cat.image}
                    alt={`${cat.label1} ${cat.label2}`}
                    isActive={isActive}
                  />
                </button>
              )
            })}
          </div>

          {/* Navigation dots */}
          <div className="flex items-center gap-3 mt-10">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.id}
                onClick={() => advance(i)}
                aria-label={`View ${cat.label1} ${cat.label2}`}
                className="rounded-full focus-visible:outline-none"
                style={{
                  width: i === activeIndex ? '24px' : '5px',
                  height: '5px',
                  background:
                    i === activeIndex
                      ? 'rgba(242,179,94,0.8)'
                      : 'rgba(255,255,255,0.18)',
                  transition: 'width 0.4s ease, background 0.4s ease',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function CardImage({
  src,
  alt,
  isActive,
}: {
  src: string
  alt: string
  isActive: boolean
}) {
  const [errored, setErrored] = useState(false)

  const shell: React.CSSProperties = {
    width: '100%',
    height: `${CARD_H}px`,
    borderRadius: '14px',
    overflow: 'hidden',
    boxShadow: isActive
      ? '0 32px 100px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.06)'
      : '0 10px 40px rgba(0,0,0,0.5)',
  }

  if (errored) {
    return (
      <div
        style={{
          ...shell,
          background: 'rgba(44,30,52,0.38)',
          border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p
          style={{
            fontSize: '12px',
            color: 'rgba(255,255,255,0.18)',
            fontStyle: 'italic',
            textAlign: 'center',
            padding: '16px',
            lineHeight: '1.5',
          }}
        >
          {alt}
        </p>
      </div>
    )
  }

  return (
    <div style={shell}>
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        onError={() => {
          console.warn(`[MemoPrototypeSection] Missing card image: ${src}`)
          setErrored(true)
        }}
      />
    </div>
  )
}
