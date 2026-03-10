import { useEffect, useRef } from 'react'
import styles from './GamePlayer.module.css'
import { incrementPlayCount } from '../lib/supabase'

export default function GamePlayer({ game, onClose }) {
  const hasTracked = useRef(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    // Track play after 3 seconds
    if (!hasTracked.current && game) {
      const timer = setTimeout(() => {
        incrementPlayCount(game.id).catch(() => {})
        hasTracked.current = true
      }, 3000)
      return () => clearTimeout(timer)
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [game])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!game) return null

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.gameInfo}>
            <h2 className={styles.title}>{game.title}</h2>
            <span className={styles.category}>{game.category}</span>
          </div>
          <div className={styles.actions}>
            <button
              className={styles.fullscreenBtn}
              onClick={() => document.querySelector('.' + styles.iframe)?.requestFullscreen?.()}
              title="Fullscreen"
            >
              ⛶
            </button>
            <button className={styles.closeBtn} onClick={onClose} title="Close (Esc)">✕</button>
          </div>
        </div>

        <div className={styles.gameArea}>
          <iframe
            src={game.game_url}
            className={styles.iframe}
            title={game.title}
            allowFullScreen
            allow="autoplay; fullscreen; microphone; gamepad"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock"
          />
        </div>

        {game.description && (
          <div className={styles.footer}>
            <p className={styles.description}>{game.description}</p>
          </div>
        )}
      </div>
    </div>
  )
}
