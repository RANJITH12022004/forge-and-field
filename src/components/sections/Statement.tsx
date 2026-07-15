import { useEffect, useRef } from 'react'
import { statement } from '../../data/content'
import { gsap, ScrollTrigger, registerGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

registerGsap()

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    if (!section || !text) return

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 768px)': () => {
          if (reduced) return
          gsap.fromTo(
            text,
            { scale: 0.92, letterSpacing: '0.02em', opacity: 0.7 },
            {
              scale: 1,
              letterSpacing: '-0.03em',
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 70%',
                end: '+=70%',
                pin: true,
                scrub: true,
                anticipatePin: 1,
              },
            },
          )
        },
        '(max-width: 767px)': () => {
          if (reduced) return
          gsap.from(text, {
            y: 40,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          })
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className="diagonal-cut relative z-20 flex h-[70vh] min-h-[480px] w-full items-center justify-center bg-racing-red px-site md:h-[85vh]"
      aria-label="Core belief"
    >
      <h2
        ref={textRef}
        className="font-display max-w-5xl text-center text-[clamp(28px,6.5vw,72px)] font-black uppercase leading-[1.05] tracking-tight text-pure-white"
      >
        {statement}
      </h2>
    </section>
  )
}
