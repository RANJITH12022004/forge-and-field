import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MagneticButton } from './MagneticButton'
import { navLinks, site } from '../data/content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 z-50 flex h-20 w-full items-center justify-between px-site transition-colors duration-500 ${
          scrolled
            ? 'border-b-[0.5px] border-pure-white/10 bg-obsidian/80 backdrop-blur-md'
            : 'border-b-[0.5px] border-transparent bg-obsidian/40 backdrop-blur-sm'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label={site.name}
        >
          <img
            src={site.logoMark}
            alt=""
            className="h-9 w-9 object-contain md:h-10 md:w-10"
            aria-hidden="true"
          />
          <span className="font-display text-[18px] font-extrabold tracking-tighter text-pure-white md:text-[22px]">
            {site.wordmark}
          </span>
        </a>

        <div className="hidden items-center gap-gutter md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-label text-pure-white/60 transition-colors duration-300 hover:text-racing-red"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticButton href="#contact" variant="primary" className="!px-6 !py-2">
            Get in Touch
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="relative flex h-10 w-10 flex-col items-end justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-[1.5px] w-7 bg-pure-white transition-transform duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              open ? 'translate-y-[5px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] bg-pure-white transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              open ? 'w-7 -translate-y-[5px] -rotate-45' : 'w-5'
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-obsidian px-site md:hidden"
          >
            <ul className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 * i,
                    duration: 0.45,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <a
                    href={link.href}
                    className="font-display text-[clamp(40px,12vw,72px)] font-extrabold leading-none tracking-tight text-pure-white"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-16"
            >
              <MagneticButton
                href="#contact"
                variant="primary"
                className="w-full"
                onClick={() => {
                  setOpen(false)
                }}
              >
                Get in Touch
              </MagneticButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
