import MovieBadge from './MovieBadge'

/** One place of Riley's mind in the list on the Mind World page. */
export default function PlaceCard({ place }) {
  return (
    <article
      className="rounded-2xl border-l-4 bg-panel/80 p-5 ring-1 ring-white/10"
      style={{ borderLeftColor: place.color }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: place.color }}>
          {place.type}
        </p>
        <MovieBadge movies={place.movies || [place.movie]} />
      </div>
      <h3 className="mt-1 text-lg font-extrabold">{place.name}</h3>
      <p className="mt-2 text-sm text-white/70">{place.description}</p>
    </article>
  )
}
