// The chosen emotion theme. It is kept in the browser and put on <html> as
// data-theme, where themes.css swaps the colors. '' means the original look.

const STORAGE_KEY = 'insideout-theme'
export const THEME_IDS = ['joy', 'sadness', 'anger', 'fear', 'disgust', 'anxiety', 'envy', 'ennui', 'embarrassment']

function apply(theme) {
  if (theme) document.documentElement.dataset.theme = theme
  else delete document.documentElement.dataset.theme
  // the glass orb in the browser tab takes the theme's color too
  const icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = theme ? `/icons/${theme}.png` : '/favicon.png'
}

function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return THEME_IDS.includes(saved) ? saved : ''
  } catch {
    return '' // storage can be blocked, e.g. in private windows
  }
}

let current = readSaved()
apply(current)

export const getTheme = () => current

export function saveTheme(theme) {
  current = theme
  apply(theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // not saved: the theme only lasts until the page is reloaded
  }
}
