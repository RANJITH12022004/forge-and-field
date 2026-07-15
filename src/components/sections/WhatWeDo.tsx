import { useEffect, useRef } from 'react'
import { services } from '../../data/content'
import { gsap, ScrollTrigger, registerGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

registerGsap()

export function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin) return

    const items = itemsRef.current.filter(Boolean) as HTMLDivElement[]

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 768px)': () => {
          if (reduced) return

          // Stack all services in one viewport slot; reveal one at a time
          gsap.set(items, {
            position: 'absolute',
            inset: 0,
            opacity: 0,
            pointerEvents: 'none',
          })
          gsap.set(items[0], { opacity: 1, pointerEvents: 'auto' })

          const number0 = items[0]?.querySelector('[data-number]')
          if (number0) gsap.set(number0, { color: '#E10600' })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: `+=${items.length * 100}%`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
            },
          })

          items.forEach((item, i) => {
            if (i === 0) return
            const prev = items[i - 1]
            const number = item.querySelector('[data-number]')
            const line = item.querySelector('[data-line]')

            // Hold previous briefly, then transition out / in with distinct motion
            if (i === 1) {
              tl.to(prev, { opacity: 0, y: -40, duration: 0.5 }, '+=0.35')
              tl.fromTo(
                item,
                {
                  opacity: 0,
                  y: 90,
                  clipPath: 'inset(100% 0 0 0)',
                  pointerEvents: 'none',
                },
                {
                  opacity: 1,
                  y: 0,
                  clipPath: 'inset(0% 0 0 0)',
                  pointerEvents: 'auto',
                  duration: 0.7,
                  ease: 'power3.out',
                },
                '<0.1',
              )
            } else if (i === 2) {
              tl.to(prev, { opacity: 0, x: -40, duration: 0.5 }, '+=0.35')
              tl.fromTo(
                item,
                {
                  opacity: 0,
                  clipPath: 'inset(0 100% 0 0)',
                  pointerEvents: 'none',
                },
                {
                  opacity: 1,
                  clipPath: 'inset(0 0% 0 0)',
                  pointerEvents: 'auto',
                  duration: 0.7,
                  ease: 'power3.out',
                },
                '<0.1',
              )
            } else {
              tl.to(prev, { opacity: 0, y: -30, duration: 0.5 }, '+=0.35')
              tl.fromTo(
                item,
                {
                  opacity: 0,
                  rotateX: 55,
                  transformOrigin: 'top center',
                  pointerEvents: 'none',
                },
                {
                  opacity: 1,
                  rotateX: 0,
                  pointerEvents: 'auto',
                  duration: 0.75,
                  ease: 'power3.out',
                },
                '<0.1',
              )
            }

            if (number) {
              tl.fromTo(
                number,
                { scale: 0.75, color: 'rgba(255,255,255,0.1)' },
                { scale: 1, color: '#E10600', duration: 0.5 },
                '<0.05',
              )
            }
            if (line) {
              tl.fromTo(
                line,
                { scaleX: 0.2 },
                { scaleX: 1, duration: 0.55, ease: 'power3.out' },
                '<',
              )
            }
          })

          // Hold final card briefly at end
          tl.to({}, { duration: 0.4 })
        },
        '(max-width: 767px)': () => {
          // Natural document flow; sequential reveal
          gsap.set(items, { clearProps: 'all' })
          if (reduced) return
          items.forEach((item) => {
            gsap.from(item, {
              y: 36,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                once: true,
              },
            })
          })
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="services" ref={sectionRef} className="relative bg-obsidian">
      <div ref={pinRef} className="min-h-screen px-site py-24 md:py-0">
        <div className="grid w-full grid-cols-1 gap-12 md:min-h-screen md:grid-cols-12 md:items-center md:gap-gutter md:py-32">
          <div className="md:col-span-4">
            <p className="mb-4 font-mono-label text-racing-red">Capabilities</p>
            <h2 className="font-display text-[clamp(40px,6vw,56px)] font-bold leading-tight tracking-tight text-pure-white">
              WHAT WE
              <br />
              BUILD
            </h2>
          </div>

          <div
            className="relative flex flex-col gap-16 md:col-span-8 md:min-h-[420px]"
            style={{ perspective: 1200 }}
          >
            {services.map((service, i) => (
              <div
                key={service.number}
                ref={(el) => {
                  itemsRef.current[i] = el
                }}
                className="flex flex-col gap-6 md:flex-row md:gap-8"
              >
                <div
                  data-number
                  className="font-display text-[clamp(48px,8vw,80px)] leading-none text-pure-white/10 md:min-w-[100px]"
                >
                  {service.number}
                </div>
                <div className="flex-1">
                  <h3 className="font-display mb-4 text-[clamp(28px,4vw,48px)] font-bold tracking-tight text-pure-white">
                    {service.title}
                  </h3>
                  <p className="max-w-xl text-[18px] leading-8 text-pure-white/40 md:text-[20px] md:leading-8">
                    {service.description}
                  </p>
                  <div
                    data-line
                    className="mt-8 h-[2px] w-24 origin-left scale-x-100 bg-racing-red/50"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
