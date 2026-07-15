type ImageSlotProps = {
  label: string
  logoSrc: string
  faviconSrc?: string
  aspect?: string
  className?: string
  logoMode?: 'mark' | 'full'
}

/**
 * Client brand treatment — logos/favicons from public/work/.
 * REPLACE WITH REAL SCREENSHOT/RENDER when product UI assets are available —
 * do not fill with stock imagery or AI-generated placeholder art.
 */
export function ImageSlot({
  label,
  logoSrc,
  faviconSrc,
  aspect = 'aspect-[4/5]',
  className = '',
  logoMode = 'mark',
}: ImageSlotProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-obsidian ${aspect} ${className}`}
      aria-label={`${label} brand`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(225,6,0,0.07)_0%,transparent_42%,transparent_100%)]" />

      {faviconSrc ? (
        <img
          src={faviconSrc}
          alt=""
          className="absolute top-6 left-6 h-9 w-9 object-contain md:top-8 md:left-8 md:h-11 md:w-11"
          aria-hidden="true"
        />
      ) : null}

      <div className="absolute inset-0 flex items-center justify-center p-10 md:p-14">
        <img
          src={logoSrc}
          alt={`${label} logo`}
          className={
            logoMode === 'full'
              ? 'max-h-[46%] w-[88%] max-w-lg object-contain'
              : 'max-h-[44%] w-[58%] max-w-[240px] object-contain'
          }
        />
      </div>
    </div>
  )
}
