import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getEmotions } from '../services/api'
import EmotionAvatar from '../components/EmotionAvatar'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import Reveal from '../components/Reveal'
import { t, getLanguage } from '../i18n'

const sections = [
  { to: '/movies', title: 'Movies', text: 'Inside Out and Inside Out 2: cast, crew and details.' },
  { to: '/emotions', title: 'Emotions', text: 'Meet Joy, Sadness, Anger, Fear, Disgust and the new teenage emotions.' },
  { to: '/places', title: 'Mind World', text: "Explore Riley's islands, Headquarters and the Memory Dump." },
  { to: '/memories', title: 'My Memories', text: 'Turn your own photos into memory orbs.' },
]

export default function Home() {
  // Floating emotion orbs in the hero come from our own API
  const { data, loading, error } = useFetch(() => getEmotions({ limit: 9 }), [])

  return (
    <div>
      {/* the welcome fills the first screen and sits in its middle; the rest appears on scrolling */}
      <section className="relative -mt-8 flex min-h-[calc(100svh-73px)] flex-col items-center justify-center pb-20 pt-8 text-center lg:min-h-[calc(100svh-61px)]">
        {loading && <Loader text={t('Loading emotions…')} />}
        {error && <ErrorMessage message={error} />}

        {/* All nine emotions; each picture links to the emotion's own page */}
        <div className="mb-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {(data?.results || []).map((e, i) => (
            <Link
              key={e.id}
              to={`/emotions/${e.id}`}
              title={e.name}
              aria-label={e.name}
              className="animate-orb-float rounded-full transition hover:scale-110"
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              <EmotionAvatar emotion={e} size={64} />
            </Link>
          ))}
        </div>
        <h1 className="text-4xl font-extrabold sm:text-6xl">
          {/* the two languages put these words in a different order */}
          {getLanguage() === 'tr' ? (
            <>
              <span className="text-yellow-400">Riley’nin zihnine</span> hoş geldin
            </>
          ) : (
            <>
              Welcome to <span className="text-yellow-400">Riley's mind</span>
            </>
          )}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
          {t(
            'Inside Out follows Riley and the emotions living in her head: Joy, Sadness, Anger, Fear and Disgust. In the sequel, new feelings like Anxiety arrive as she grows up. This wiki lets you explore the movies, the emotions and the places in her mind, and even store your own memories as glowing orbs.',
          )}
        </p>
        <Link
          to="/memories/new"
          className="mt-8 inline-block rounded-full bg-yellow-400 px-8 py-3 text-lg font-extrabold text-night shadow-lg shadow-yellow-400/30 transition hover:scale-105"
        >
          {t('Create a memory ✨')}
        </Link>

        <button
          onClick={() => document.getElementById('sections')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-sm font-bold text-white/70 hover:text-white"
        >
          {t('Scroll to explore')}
          <span aria-hidden="true" className="animate-bounce text-2xl">
            ↓
          </span>
        </button>
      </section>

      <section id="sections" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((s, i) => (
          <Reveal key={s.to} delay={i * 120} className="grid">
            <Link to={s.to} className="rounded-2xl bg-panel/80 p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-yellow-400">
              <h2 className="text-xl font-extrabold">{t(s.title)}</h2>
              <p className="mt-1 text-sm text-white/65">{t(s.text)}</p>
            </Link>
          </Reveal>
        ))}
      </section>
    </div>
  )
}
