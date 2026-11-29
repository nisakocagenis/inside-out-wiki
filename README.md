# Inside Out Wiki

A React + Tailwind wiki about Disney/Pixar's *Inside Out* and *Inside Out 2*, in English and Turkish.

**Live site:** https://inside-out-wiki.vercel.app  
**API:** https://inside-out-wiki.onrender.com (free plan: the first request may take up to a minute)

## Data sources

| Source | Used for |
|---|---|
| [TMDB API](https://developer.themoviedb.org/) (public, free key) | film details, director, cast, posters, stills, trailers |
| Our own Express REST API (`backend/`) | emotions, places in Riley's mind, moments from her day (no public API covers these) |

Both are requested in the visitor's language: TMDB with `language=tr-TR`, our API with `?lang=tr`.

## Pages

| Route | What it shows |
|---|---|
| `/` | introduction, the nine emotions, links to every section |
| `/movies` | both films, with text search and a year filter |
| `/movies/:id` | release date, director, cast, description, trailers and the emotions in that film |
| `/emotions` | search, filter by film, "Load more" |
| `/emotions/:id` | details of one emotion with its own animation (opens over the list) |
| `/places` | **Mind World**: the Headquarters control room and a searchable list of places |
| `/memories` | **memory library**: your memory orbs on a bookshelf, and the Memory Dump |
| `/memories/new` | turn a photo into a memory orb |

## Features beyond the basics

- **Memory orbs:** upload a photo and set emotion percentages. The photo turns into a glass orb, falls to the floor and you drag it into a tube that sends it to your library.
- **Memory Dump:** a deleted memory turns gray and travels to the dump. It can be brought back, or forgotten forever after a warning.
- **Headquarters:** press an emotion's button, pick an island of personality (it comes alive), send it a memory, look through Riley's eyes, get an idea, put Riley to sleep or set off the puberty alarm.
- **Bing Bong** wanders along every page and plays the soundtrack (Spotify embed).
- **Emotion themes:** pick an emotion in the navbar and the whole site takes its colors.
- **EN / TR** language switch, responsive layout, keyboard support and reduced-motion support.

Memories are stored only in the visitor's browser (IndexedDB). Sounds are generated with the Web Audio API.

## Run locally

```bash
# 1) API
cd backend && npm install && npm start        # http://localhost:4000

# 2) Frontend (new terminal)
cd frontend && npm install
cp .env.example .env                          # then fill in VITE_TMDB_KEY
npm run dev                                   # http://localhost:5173
```

`npm run lint` and `npm run build` check the frontend.

## Deploy

- **Backend** on Render: Web Service, root directory `backend`, build `npm install`, start `npm start`.
- **Frontend** on Vercel: root directory `frontend`, environment variables `VITE_TMDB_KEY` and `VITE_API_URL` (the Render URL, without a trailing slash).
- `frontend/vercel.json` sends every path to `index.html`, so deep links such as `/movies/150540` work.

On Render's free plan the API sleeps when unused; the first request can take up to a minute.

## Structure

```
frontend/src/
  pages/        one component per route
  components/   shared UI: Navbar, Footer, cards, SearchBar, LoadMore, Loader, ErrorMessage,
                the memory components, Trailers, RileyView, Bing Bong
    headquarters/   the parts of the control room (windows, console, tray, effects)
    islands/        one SVG drawing per island of personality
  hooks/        useFetch, usePagedList, useConsole, useMemoryDelivery, useWanderer
  services/     api.js (every network request)
  utils/        memoryStore (IndexedDB), emotion math, images, dates, sounds
  i18n/         t() helper and the Turkish interface texts
  *.css         theme and animations
backend/
  server.js     GET /api/emotions, /api/emotions/:id, /api/places, /api/places/:id, /api/scenes
  data/         JSON content and its Turkish translation
```

## Credits

Film data and images from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
Inside Out is a trademark of Disney/Pixar. This is a student fan project.
