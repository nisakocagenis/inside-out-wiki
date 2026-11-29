// Inside Out Wiki API
// A small REST API that serves the parts of the Inside Out universe
// (emotions, places in Riley's mind and scenes from her life) that public movie APIs do not cover.
import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'

const app = express()
const PORT = process.env.PORT || 4000

const load = (file) =>
  JSON.parse(readFileSync(new URL(`./data/${file}`, import.meta.url), 'utf8'))

const emotions = load('emotions.json')
const places = load('places.json')
const scenes = load('scenes.json')
const turkish = load('tr.json') // translated fields by collection and id

app.use(cors())

/** With ?lang=tr the Turkish fields replace the English ones; ids stay the same. */
function localize(collection, item, lang) {
  return lang === 'tr' ? { ...item, ...turkish[collection][item.id] } : item
}

/**
 * Shared helper for list endpoints.
 * Supports ?q= (text search), ?movie= (1 or 2), ?page=, ?limit= and ?lang= (en or tr).
 * Returns { results, page, totalPages, totalResults } like most public APIs.
 */
function listResponse(collection, items, query) {
  // Turkish has its own lower case rules (I → ı, İ → i)
  const locale = query.lang === 'tr' ? 'tr' : 'en'
  const q = (query.q || '').trim().toLocaleLowerCase(locale)
  const movie = Number(query.movie) || null
  const limit = Math.min(Number(query.limit) || 6, 50)
  const page = Math.max(Number(query.page) || 1, 1)

  const filtered = items.map((item) => localize(collection, item, query.lang)).filter((item) => {
    // emotions and characters list every movie they appear in (`movies`); places use `movie`
    if (movie && !(item.movies ? item.movies.includes(movie) : item.movie === movie)) return false
    if (!q) return true
    return `${item.name} ${item.description || ''}`.toLocaleLowerCase(locale).includes(q)
  })

  const totalResults = filtered.length
  const totalPages = Math.max(Math.ceil(totalResults / limit), 1)
  const start = (page - 1) * limit
  return {
    results: filtered.slice(start, start + limit),
    page,
    totalPages,
    totalResults,
  }
}

app.get('/', (_req, res) =>
  res.json({
    name: 'Inside Out Wiki API',
    endpoints: ['/api/emotions', '/api/emotions/:id', '/api/places', '/api/places/:id', '/api/scenes'],
  }),
)

app.get('/api/emotions', (req, res) => res.json(listResponse('emotions', emotions, req.query)))
app.get('/api/places', (req, res) => res.json(listResponse('places', places, req.query)))
// moments Riley sees, with what each emotion thinks about them
app.get('/api/scenes', (req, res) => res.json(listResponse('scenes', scenes, req.query)))

app.get('/api/emotions/:id', (req, res) => {
  const item = emotions.find((e) => e.id === req.params.id)
  if (!item) return res.status(404).json({ error: 'Emotion not found' })
  res.json(localize('emotions', item, req.query.lang))
})

app.get('/api/places/:id', (req, res) => {
  const item = places.find((p) => p.id === req.params.id)
  if (!item) return res.status(404).json({ error: 'Place not found' })
  res.json(localize('places', item, req.query.lang))
})

app.listen(PORT, () => console.log(`Inside Out API running on http://localhost:${PORT}`))
