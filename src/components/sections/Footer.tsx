import { site } from '../../data/content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="w-full border-t-[0.5px] border-pure-white bg-obsidian px-site py-section-gap">
      <div className="mb-16 flex w-full flex-col items-start justify-between gap-12 md:mb-24 md:flex-row md:items-end">
        <a href="#top" className="inline-block" aria-label={site.name}>
          <img
            src={site.logoPrimary}
            alt={site.name}
            className="h-16 w-auto max-w-[min(100%,420px)] object-contain object-left md:h-24"
          />
        </a>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <a
            href={`mailto:${site.email}`}
            className="font-mono-label text-pure-white/40 transition-colors duration-300 hover:text-racing-red"
          >
            {site.email}
          </a>
          {site.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="font-mono-label text-pure-white/40 transition-colors duration-300 hover:text-racing-red"
            >
              {phone.display}
            </a>
          ))}
          <div className="mt-2 flex flex-wrap gap-gutter">
            {site.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="font-mono-label cursor-default text-pure-white/30"
                title={`${item.label} — coming soon`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="font-mono-label text-[10px] tracking-widest text-pure-white/40">
        ©{year} {site.wordmark}. Engineered precision.
      </p>
    </footer>
  )
}
