import { t } from '../i18n'

/** Page footer with the data credits. */
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-6 text-center text-xs text-white/50">
      <p>
        {t('Fan project for a web programming course. Movie data from')}{' '}
        <a className="underline" href="https://www.themoviedb.org" target="_blank" rel="noreferrer">
          TMDB
        </a>
        {t('; emotions and places from our own Inside Out API.')}
      </p>
      <p className="mt-1">{t('Inside Out is a trademark of Disney/Pixar. Not affiliated.')}</p>
    </footer>
  )
}
