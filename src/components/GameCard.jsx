import { useState } from 'react'
import styles from './GameCard.module.css'

export default function GameCard({ game, onClick, index = 0 }) {
  const [imgError, setImgError] = useState(false)

  const fallbackColors = ['#1a1a2e', '#16213e', '#0f3460', '#1b1b2f', '#162447']
  const fallbackBg = fallbackColors[index % fallbackColors.length]

  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
      onClick={() => onClick(game)}
    >
      <div className={styles.thumbnail}>
        {!imgError && game.thumbnail_url ? (
          <img
            src={game.thumbnail_url}
            alt={game.title}
            className={styles.img}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className={styles.fallback} style={{ background: fallbackBg }}>
            <span className={styles.fallbackIcon}>🎮</span>
            <span className={styles.fallbackTitle}>{game.title}</span>
          </div>
        )}

        <div className={styles.overlay}>
          <button className={styles.playBtn}>▶ PLAY</button>
        </div>

        {game.featured && (
          <div className={styles.badge}>🔥 HOT</div>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{game.title}</h3>
        <div className={styles.meta}>
          <span className={styles.category}>{game.category}</span>
          {game.play_count > 0 && (
            <span className={styles.plays}>
              {game.play_count >= 1000
                ? `${(game.play_count / 1000).toFixed(1)}k plays`
                : `${game.play_count} plays`}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
