import { TiltCard } from '../TiltCard'
import { ImageSlot } from '../ImageSlot'
import { caseStudies } from '../../data/content'

export function ClientWork() {
  return (
    <section
      id="work"
      className="overflow-hidden bg-obsidian px-site py-section-gap"
    >
      <div className="mb-16 flex flex-col items-start justify-between gap-6 md:mb-24 md:flex-row md:items-end">
        <h2 className="font-display text-[clamp(40px,8vw,80px)] font-bold leading-none tracking-tight text-pure-white">
          CLIENT
          <br />
          PROJECTS
        </h2>
        <p className="font-mono-label text-pure-white/40 md:text-right">
          Long-term partners we build and maintain with
        </p>
      </div>

      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        {caseStudies.map((study) => {
          const featured = study.weight === 'featured'
          const CardInner = (
            <>
              <ImageSlot
                label={study.title}
                logoSrc={study.logo}
                faviconSrc={study.favicon}
                logoMode={study.id === 'raise-cortex' ? 'full' : 'mark'}
                aspect={
                  featured ? 'aspect-[3/4] md:aspect-[4/5]' : 'aspect-[4/5]'
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-95" />
              <div className="absolute bottom-8 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                <span className="mb-2 block font-mono-label text-[10px] text-racing-red">
                  {study.label}
                </span>
                <h3
                  className={`font-display uppercase tracking-tight text-pure-white ${
                    featured
                      ? 'text-[clamp(28px,3vw,40px)]'
                      : 'text-[clamp(24px,2.5vw,32px)]'
                  }`}
                >
                  {study.title}
                </h3>
                <p className="mt-4 max-w-md text-[14px] leading-5 text-pure-white/50 md:text-[15px] md:leading-6">
                  {study.description}
                </p>
              </div>
            </>
          )

          return (
            <div key={study.id} className={featured ? 'md:mt-24' : ''}>
              <a
                href={study.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <TiltCard featured={featured} maxTilt={featured ? 8 : 6}>
                  <div className="relative">{CardInner}</div>
                </TiltCard>
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
