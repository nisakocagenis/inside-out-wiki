import { t } from '../i18n'

// Turns a movies array like [1] or [1, 2] into readable text.
export function movieLabel(movies = []) {
  if (movies.length === 2) return t('Both movies')
  return movies[0] === 2 ? t('Inside Out 2 (2024)') : t('Inside Out (2015)')
}
