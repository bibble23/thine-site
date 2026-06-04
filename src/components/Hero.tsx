import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { hero } from '../lib/content'
import { ease } from '../lib/motion'

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      mouseX.set((e.clientX - cx) * 0.015)
      mouseY.set((e.clientY - cy) * 0.015)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -30])

  const line1Opacity = useTransform(scrollYProgress, [0.08, 0.2, 0.38, 0.48], [0, 1, 1, 0])
  const line2Opacity = useTransform(scrollYProgress, [0.12, 0.24, 0.38, 0.48], [0, 1, 1, 0])
  const line3Opacity = useTransform(scrollYProgress, [0.3, 0.42, 0.58, 0.68], [0, 1, 1, 0])
  const line4Opacity = useTransform(scrollYProgress, [0.35, 0.46, 0.58, 0.68], [0, 1, 1, 0])
  const line5Opacity = useTransform(scrollYProgress, [0.55, 0.68, 0.9, 1], [0, 1, 1, 0.4])
  const line5Scale = useTransform(scrollYProgress, [0.55, 0.68], [0.97, 1])

  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85])
  const taglineOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1])

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])

  const lineOpacities = [line1Opacity, line2Opacity, line3Opacity, line4Opacity, line5Opacity]

  return (
    <section ref={sectionRef} style={{ height: '220vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          src="/references/hero/hero-video.mp4"
          style={{ x: springX, y: springY }}
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90"
        />

        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0C0C0C] to-transparent" />

        {/* Title - bottom left */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute bottom-28 left-8 md:left-16 max-w-2xl"
        >
          {hero.title.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.span
                className="block font-serif text-6xl md:text-8xl lg:text-9xl text-white leading-[0.92] tracking-tight"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, ease, delay: 0.4 + i * 0.13 }}
              >
                {line}
              </motion.span>
            </div>
          ))}
        </motion.div>

        {/* Scroll-stage copy lines */}
        <div className="absolute bottom-28 left-8 md:left-16 max-w-xl space-y-2 pointer-events-none">
          {hero.lines.map((line, i) => {
            const isLast = i === hero.lines.length - 1
            return (
              <motion.p
                key={i}
                style={{
                  opacity: lineOpacities[i],
                  scale: isLast ? line5Scale : undefined,
                }}
                className={`text-white/80 leading-snug whitespace-pre-line ${
                  isLast
                    ? 'text-2xl md:text-3xl font-light text-white/95'
                    : 'text-lg md:text-xl font-light'
                }`}
              >
                {line}
              </motion.p>
            )
          })}
        </div>

        {/* Tagline - appears late in scroll */}
        <motion.p
          style={{ opacity: taglineOpacity }}
          className="absolute bottom-12 left-8 md:left-16 text-[11px] uppercase tracking-[0.2em] text-white/35 font-medium"
        >
          {hero.tagline}
        </motion.p>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
