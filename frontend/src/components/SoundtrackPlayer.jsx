import { useEffect, useRef, useState } from 'react'
import { t } from '../i18n'

// The official "Inside Out (Original Motion Picture Soundtrack)" album by Michael Giacchino.
// We use Spotify's embedded player, so no copyrighted audio files live in this project.
const ALBUM_ID = '1sNK9vLvzIo626GznCEsBN'
const HEIGHT = 352

let spotifyApi // the Spotify iframe API script is loaded only once

function loadSpotifyApi() {
  if (!spotifyApi) {
    spotifyApi = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = resolve
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      script.async = true
      script.onerror = () => {
        spotifyApi = undefined
        reject(new Error('Spotify could not be loaded'))
      }
      document.body.appendChild(script)
    })
  }
  return spotifyApi
}

/** Shows the soundtrack and tries to start playing as soon as it is ready. */
export default function SoundtrackPlayer() {
  const hostRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    const slot = document.createElement('div') // Spotify replaces this with its iframe
    host.appendChild(slot)
    let controller
    let cancelled = false

    loadSpotifyApi()
      .then((api) => {
        if (cancelled) return
        api.createController(slot, { uri: `spotify:album:${ALBUM_ID}`, width: '100%', height: HEIGHT }, (c) => {
          if (cancelled) return c.destroy()
          controller = c
          c.addListener('ready', () => c.play())
        })
      })
      .catch(() => !cancelled && setFailed(true))

    return () => {
      cancelled = true
      controller?.destroy() // stops the music when the player closes
      host.innerHTML = ''
    }
  }, [])

  return (
    <>
      <div ref={hostRef} style={{ minHeight: failed ? 0 : HEIGHT }} />
      {failed && (
        // plain embed as a fallback if the script is blocked
        <iframe
          title={t('Inside Out soundtrack on Spotify')}
          src={`https://open.spotify.com/embed/album/${ALBUM_ID}`}
          width="100%"
          height={HEIGHT}
          allow="autoplay; encrypted-media"
          className="rounded-xl border-0"
        />
      )}
    </>
  )
}
