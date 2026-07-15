import { useEffect, useRef } from 'react'
import { MagneticButton } from '../MagneticButton'
import { contact, site } from '../../data/content'
import { gsap, registerGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

registerGsap()

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content || reduced) return

    const ctx = gsap.context(() => {
      gsap.from(content.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="diagonal-cut-reverse relative z-30 w-full bg-racing-red px-site py-section-gap"
    >
      <div ref={contentRef} className="mx-auto max-w-4xl text-center">
        <h2 className="font-display mb-12 text-[clamp(40px,10vw,100px)] font-black uppercase leading-[0.9] tracking-tight text-pure-white">
          {contact.heading}
        </h2>

        <div className="mb-10">
          <p className="mb-3 font-mono-label text-pure-white/60">Email</p>
          <a
            href={`mailto:${site.email}`}
            className="font-display block text-[clamp(22px,4vw,40px)] font-bold text-pure-white underline decoration-2 underline-offset-8 transition-opacity duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-70"
          >
            {site.email}
          </a>
        </div>

        <div className="mb-8 md:mb-12">
          <p className="mb-3 font-mono-label text-pure-white/60">Phone</p>
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-12">
            {site.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="font-display text-[clamp(22px,3.5vw,36px)] font-bold text-pure-white underline decoration-2 underline-offset-8 transition-opacity duration-400 hover:opacity-70"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </div>

        <div className="mb-14 flex flex-wrap items-center justify-center gap-8">
          {site.social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              className="font-mono-label cursor-default text-pure-white/50"
              title={`${item.label} — coming soon`}
            >
              {item.label}
              <span className="ml-2 text-pure-white/30">(coming soon)</span>
            </a>
          ))}
        </div>

        <MagneticButton
          href={`mailto:${site.email}`}
          variant="secondary"
          className="!border-0 !bg-pure-white !px-12 !py-5 !text-[14px] !text-racing-red hover:!scale-105"
        >
          {contact.cta}
        </MagneticButton>
      </div>
    </section>
  )
}
