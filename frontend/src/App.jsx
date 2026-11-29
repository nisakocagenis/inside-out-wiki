import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { t, getLanguage, setLanguage } from './i18n'
import Navbar from './components/Navbar'
import RoomBackground from './components/RoomBackground'
import ThemeAmbience from './components/ThemeAmbience'
import { getTheme, saveTheme } from './utils/theme'
import Footer from './components/Footer'
import BingBong from './components/BingBong'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetail from './pages/MovieDetail'
import Emotions from './pages/Emotions'
import EmotionDetail from './pages/EmotionDetail'
import Places from './pages/Places'
import Memories from './pages/Memories'
import CreateMemory from './pages/CreateMemory'

/** Scroll back to the top whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    // opening or closing an emotion window should keep the list where it is
    const insideEmotions = previous.current.startsWith('/emotions') && pathname.startsWith('/emotions')
    previous.current = pathname
    if (!insideEmotions) window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="text-6xl">🫥</p>
      <h1 className="mt-4 text-2xl font-extrabold">{t('Page not found')}</h1>
      <Link to="/" className="mt-4 inline-block text-yellow-400 underline">
        {t('Back to Headquarters')}
      </Link>
    </div>
  )
}

export default function App() {
  const [language, setCurrent] = useState(getLanguage)

  const [theme, setTheme] = useState(getTheme)

  function changeTheme(next) {
    saveTheme(next)
    setTheme(next)
  }

  function changeLanguage(next) {
    setLanguage(next)
    setCurrent(next)
  }

  return (
    // the key remounts the page on a language change, so all texts and data reload
    <div key={language} className="flex min-h-screen flex-col">
      <RoomBackground />
      <ThemeAmbience theme={theme} />
      <ScrollToTop />
      <Navbar language={language} onLanguageChange={changeLanguage} theme={theme} onThemeChange={changeTheme} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/emotions" element={<Emotions />}>
            <Route path=":id" element={<EmotionDetail />} />
          </Route>
          <Route path="/places" element={<Places />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/memories/new" element={<CreateMemory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BingBong />
    </div>
  )
}
