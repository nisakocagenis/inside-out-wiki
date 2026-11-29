// All network access lives here so components never call fetch directly.
// Both APIs are asked for the language the visitor picked.
import { t, getLanguage, getLocale } from '../i18n'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const TMDB_KEY = import.meta.env.VITE_TMDB_KEY
const OWN_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export const IMG_BASE = 'https://image.tmdb.org/t/p'

// Inside Out (2015) and Inside Out 2 (2024) on TMDB
export const MOVIE_IDS = { 1: 150540, 2: 1022789 }

/** Fetch JSON and turn network and HTTP errors into readable Errors. */
async function getJson(url) {
  let res
  try {
    res = await fetch(url)
  } catch {
    throw new Error(t('Could not reach the server. Check your connection and try again.'))
  }
  if (!res.ok) throw new Error(t('Request failed ({status})', { status: res.status }))
  return res.json()
}

/** Build a query string and skip empty values. */
function qs(params) {
  const sp = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') sp.set(k, v)
  })
  return sp.toString()
}

// async so a missing key becomes a rejected promise the UI can show as an error
const tmdb = async (path, params = {}) => {
  if (!TMDB_KEY) throw new Error(t('Missing TMDB key. Add VITE_TMDB_KEY to your .env file.'))
  return await getJson(`${TMDB_BASE}${path}?${qs({ api_key: TMDB_KEY, language: getLocale(), ...params })}`)
}

/** A request to our own API, in the current language. */
const own = (path, params = {}) => getJson(`${OWN_BASE}${path}?${qs({ ...params, lang: getLanguage() })}`)

// ---------- TMDB: movies ----------

/** The two Disney/Pixar movies this wiki is about, fetched by TMDB id. */
export function getMainMovies() {
  return Promise.all(Object.values(MOVIE_IDS).map((id) => tmdb(`/movie/${id}`)))
}

/** One film with its cast, crew and videos. */
export function getMovie(id) {
  return tmdb(`/movie/${id}`, {
    append_to_response: 'credits,videos',
    include_video_language: `${getLanguage()},en`,
  })
}

/** The YouTube trailers of a film: the visitor's language first, then "Official" ones. */
export function pickTrailers(movie) {
  const score = (v) => (v.iso_639_1 === getLanguage() ? 2 : 0) + (v.name.includes('Official') ? 1 : 0)
  return (movie.videos?.results || [])
    .filter((v) => v.site === 'YouTube' && v.type === 'Trailer')
    .sort((a, b) => score(b) - score(a))
    .slice(0, 6)
}

/**
 * Pictures and official videos of both films, for the "Riley's eyes" screen:
 * { stills: [{ id, path, movie }], videos: [{ id (YouTube key), name, movie }] }
 */
export async function getFilmMoments() {
  const VIDEO_ORDER = ['Clip', 'Trailer', 'Teaser']
  const films = await Promise.all(
    Object.entries(MOVIE_IDS).map(async ([movie, id]) => {
      const [images, videos] = await Promise.all([
        // "null" language = clean pictures without titles or text on them
        tmdb(`/movie/${id}/images`, { language: '', include_image_language: 'null' }),
        // English videos too, because only few have a Turkish version
        tmdb(`/movie/${id}/videos`, { include_video_language: `${getLanguage()},en` }),
      ])
      return {
        stills: images.backdrops.slice(0, 12).map((b) => ({ id: b.file_path, path: b.file_path, movie })),
        videos: videos.results
          .filter((v) => v.site === 'YouTube' && v.official && VIDEO_ORDER.includes(v.type))
          // videos in the visitor's language first, then clips before trailers
          .sort(
            (a, b) =>
              (b.iso_639_1 === getLanguage()) - (a.iso_639_1 === getLanguage()) ||
              VIDEO_ORDER.indexOf(a.type) - VIDEO_ORDER.indexOf(b.type),
          )
          .slice(0, 8)
          .map((v) => ({ id: v.key, name: v.name, movie })),
      }
    }),
  )
  return { stills: films.flatMap((f) => f.stills), videos: films.flatMap((f) => f.videos) }
}

// ---------- Own API: emotions & places ----------

export function getEmotions(params = {}) {
  return own('/api/emotions', params)
}

export function getEmotion(id) {
  return own(`/api/emotions/${id}`)
}

export function getPlaces(params = {}) {
  return own('/api/places', params)
}

/** Moments from Riley's life, with what each emotion thinks about them. */
export function getScenes() {
  return own('/api/scenes', { limit: 50 })
}
