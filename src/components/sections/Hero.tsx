import { useCallback, useEffect, useRef } from 'react'
import { MagneticButton } from '../MagneticButton'
import { hero, site } from '../../data/content'
import { gsap, ScrollTrigger, registerGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

registerGsap()

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const bloomRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const onPointerMove = useCallback(
    (e: MouseEvent) => {
      if (reduced || window.innerWidth < 768) return
      const cx = (e.clientX / window.innerWidth - 0.5) * 2
      const cy = (e.clientY / window.innerHeight - 0.5) * 2
      if (bloomRef.current) {
        gsap.to(bloomRef.current, {
          x: cx * 40,
          y: cy * 30,
          duration: 1.2,
          ease: 'power3.out',
          overwrite: 'auto',
        })
      }
      if (planeRef.current) {
        gsap.to(planeRef.current, {
          x: cx * -24,
          y: cy * -16,
          rotateX: cy * -4,
          rotateY: cx * 4,
          duration: 1.4,
          ease: 'power3.out',
          overwrite: 'auto',
        })
      }
    },
    [reduced],
  )

  useEffect(() => {
    window.addEventListener('mousemove', onPointerMove)
    return () => window.removeEventListener('mousemove', onPointerMove)
  }, [onPointerMove])

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 768px)': () => {
          if (reduced) return

          gsap.to(content, {
            y: 120,
            rotateX: 8,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=140%',
              pin: true,
              scrub: true,
              anticipatePin: 1,
            },
          })

          if (bloomRef.current) {
            gsap.to(bloomRef.current, {
              scale: 1.3,
              opacity: 0.05,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: '+=140%',
                scrub: true,
              },
            })
          }
        },
        '(max-width: 767px)': () => {
          if (reduced) return
          gsap.from(content, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          })
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <header
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-start justify-center overflow-hidden bg-obsidian px-site pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{ perspective: 1000 }}
      >
        <div
          ref={bloomRef}
          className="absolute -top-1/4 -right-1/4 h-[70vw] w-[70vw] rounded-full bg-racing-red/10 blur-[120px]"
        />
        <div className="absolute bottom-0 left-0 h-[40vw] w-[40vw] rounded-full bg-racing-red/5 blur-[100px]" />
        <div
          ref={planeRef}
          className="absolute top-1/3 right-[8%] hidden h-48 w-48 border-[0.5px] border-pure-white/10 md:block"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-4 border-[0.5px] border-racing-red/30" />
        </div>
      </div>

      <div ref={contentRef} className="relative z-10 w-full max-w-6xl">
        <img
          src={site.logoPrimary}
          alt={site.name}
          className="mb-8 h-12 w-auto max-w-[280px] object-contain object-left md:mb-10 md:h-16 md:max-w-[360px]"
        />
        <h1 className="font-display flex flex-col text-[clamp(40px,10vw,110px)] leading-[0.92] tracking-[-0.04em]">
          <span className="font-thin text-pure-white">{hero.lineThin}</span>
          <span className="font-black text-racing-red">{hero.lineBold}</span>
        </h1>
        <p className="font-body mt-8 max-w-lg text-[18px] leading-8 text-pure-white/60 md:text-[20px] md:leading-8">
          {hero.subhead}
        </p>
        <div className="mt-12 w-full md:w-auto">
          <MagneticButton
            href="#contact"
            variant="ghost-red"
            className="w-full md:w-auto"
          >
            {hero.cta}
            <span aria-hidden="true" className="text-[18px] leading-none">
              →
            </span>
          </MagneticButton>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-pure-white/20">
        <span className="font-mono-label">Scroll</span>
      </div>
    </header>
  )
}
