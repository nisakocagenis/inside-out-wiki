import { t } from '../i18n'

// Image helpers used by the "Create a memory" page.

/** Load a File into an <img> element. */
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => reject(new Error(t('This file is not a valid image')))
    img.src = url
  })
}

/** Shrink a photo so it is cheap to store; returns a JPEG data URL. */
export async function resizeImage(file, maxSize = 600) {
  const img = await loadImage(file)
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.8)
}

/**
 * Very simple "mood" guess from the photo's average color.
 * It is only a suggestion; the user always decides.
 * Returns the id of one of the five core emotions.
 */
export function suggestEmotion(dataUrl) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = c.height = 24
      const ctx = c.getContext('2d')
      ctx.drawImage(img, 0, 0, 24, 24)
      const { data } = ctx.getImageData(0, 0, 24, 24)

      let r = 0, g = 0, b = 0
      const pixels = data.length / 4
      for (let i = 0; i < data.length; i += 4) {
        r += data[i]; g += data[i + 1]; b += data[i + 2]
      }
      r /= pixels * 255; g /= pixels * 255; b /= pixels * 255

      const max = Math.max(r, g, b)
      const min = Math.min(r, g, b)
      const lightness = (max + min) / 2
      const sat = max === min ? 0 : (max - min) / (1 - Math.abs(2 * lightness - 1))
      let hue = 0
      if (max !== min) {
        const d = max - min
        if (max === r) hue = ((g - b) / d) % 6
        else if (max === g) hue = (b - r) / d + 2
        else hue = (r - g) / d + 4
        hue = (hue * 60 + 360) % 360
      }

      if (lightness < 0.28) return resolve('fear') // dark photo
      if (sat < 0.15) return resolve(lightness > 0.6 ? 'joy' : 'sadness') // gray
      if (hue < 20 || hue >= 340) return resolve('anger')
      if (hue < 70) return resolve('joy')
      if (hue < 170) return resolve('disgust')
      if (hue < 260) return resolve('sadness')
      return resolve('fear')
    }
    img.onerror = () => resolve('joy')
    img.src = dataUrl
  })
}
