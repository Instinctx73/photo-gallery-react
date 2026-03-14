import { GlowingEffect } from '@/components/ui/glowing-effect'

function HeartIcon({ filled }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 20.25c-.3 0-.6-.11-.83-.32-4.48-4.1-7.39-6.79-7.39-10.37A5.3 5.3 0 0 1 9.15 4.2c1.18 0 2.32.45 3.15 1.27A4.46 4.46 0 0 1 15.45 4.2a5.3 5.3 0 0 1 5.37 5.36c0 3.58-2.9 6.27-7.39 10.37-.23.21-.53.32-.83.32Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PhotoCard({ photo, isFavorite, onToggleFavorite }) {
  return (
    <article className="min-h-[14rem] list-none">
      <div className="relative h-full rounded-[1.6rem] border border-cyan-300/10 p-[3px]">
      <GlowingEffect
        borderWidth={3}
        disabled={false}
        glow
        inactiveZone={0.01}
        proximity={72}
        spread={40}
      />
        <div className="relative z-10 overflow-hidden rounded-[1.35rem] border border-white/5 bg-slate-950 shadow-[0_22px_50px_-28px_rgba(34,211,238,0.22)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
            <img
              alt={`Captured by ${photo.author}`}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
              loading="lazy"
              src={photo.download_url}
            />
          </div>
          <div className="relative flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
                Author
              </p>
              <h2 className="truncate pt-1 text-base font-semibold text-white">
                {photo.author}
              </h2>
            </div>
            <button
              aria-label={
                isFavorite
                  ? `Remove ${photo.author} from favourites`
                  : `Add ${photo.author} to favourites`
              }
              className={`rounded-full border p-3 transition ${
                isFavorite
                  ? 'border-cyan-300 bg-cyan-400 text-slate-950'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-300 hover:text-cyan-300'
              }`}
              onClick={() => onToggleFavorite(photo.id)}
              type="button"
            >
              <HeartIcon filled={isFavorite} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PhotoCard
