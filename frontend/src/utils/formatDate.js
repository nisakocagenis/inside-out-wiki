import { getLocale } from '../i18n'

/** "2015-06-17" (as TMDB sends it) becomes "June 17, 2015" or "17 Haziran 2015". */
export function formatDate(isoDate) {
  // the time keeps the day from shifting in time zones west of Greenwich
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString(getLocale(), { day: 'numeric', month: 'long', year: 'numeric' })
}
