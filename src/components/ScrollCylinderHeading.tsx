import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  lines: string[]
  className?: string
}

export function ScrollCylinderHeading({ lines, className = '' }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const els = Array.from(wrapper.querySelectorAll<HTMLElement>('.cyl-line'))
    if (!els.length) return

    const ctx = gsap.context(() => {
      // Set initial 3-D cylinder state
      els.forEach((el, i) => {
        gsap.set(el, {
          rotateX: 40 + i * 8,
          opacity: 0,
          y: 20,
          transformOrigin: '50% 100%',
        })
      })

      // Animate into view on scroll
      gsap.to(els, {
        rotateX: 0,
        opacity: 1,
        y: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    })

    return () => ctx.revert()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrapperRef} style={{ perspective: '700px' }}>
      {lines.map((line, i) => (
        <h2
          key={i}
          className={`cyl-line ${className}`}
          style={{ display: 'block', margin: 0, willChange: 'transform, opacity' }}
        >
          {line}
        </h2>
      ))}
    </div>
  )
}
