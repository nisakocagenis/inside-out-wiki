import { movieLabel } from '../utils/movieLabel'

/** One place of Riley's mind in the list on the Mind World page. */
export default function PlaceCard({ place }) {
  return (
    <article
      className="rounded-2xl border-l-4 bg-panel/80 p-5 ring-1 ring-white/10"
      style={{ borderLeftColor: place.color }}
    >
      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: place.color }}>
        {place.type} · {movieLabel(place.movies || [place.movie])}
      </p>
      <h3 className="mt-1 text-lg font-extrabold">{place.name}</h3>
      <p className="mt-2 text-sm text-white/70">{place.description}</p>
    </article>
  )
}
