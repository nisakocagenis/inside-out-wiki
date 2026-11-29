// Small translation helper for the two languages of the site (English, Turkish).
// The English text itself is the key: t('Load more'). Missing translations
// simply stay in English. When the language changes, App remounts the page, so
// every component renders (and fetches its data) again in the new language.
import tr from './tr'

const STORAGE_KEY = 'insideout-language'

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'tr' ? 'tr' : 'en'
  } catch {
    return 'en' // storage can be blocked, e.g. in private windows
  }
}

let language = readSaved()

/** Tell the browser the language: needed e.g. for correct Turkish upper case (i → İ). */
function applyToDocument() {
  document.documentElement.lang = language
  document.title = t('Inside Out Wiki')
}

export const getLanguage = () => language
export const getLocale = () => (language === 'tr' ? 'tr-TR' : 'en-US')

export function setLanguage(next) {
  language = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // not saved: the choice only lasts until the page is reloaded
  }
  applyToDocument()
}

/** Translate `text`; {name} placeholders are filled from `values`. */
export function t(text, values = {}) {
  const translated = language === 'tr' ? (tr[text] ?? text) : text
  return translated.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)
}

applyToDocument()
