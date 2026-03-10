import styles from './Hero.module.css'

export default function Hero({ featuredGames, onPlay }) {
  const hero = featuredGames?.[0]

  return (
    <div className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.text}>
          <div className={styles.eyebrow}>🔥 New & Trending</div>
          <h1 className={styles.heading}>
            Play Free<br />
            <span className={styles.accent}>Online Games</span>
          </h1>
          <p className={styles.sub}>
            Hundreds of free browser games. No download, no signup. Just play.
          </p>
          {hero && (
            <button className={styles.cta} onClick={() => onPlay(hero)}>
              ▶ Play {hero.title}
            </button>
          )}
        </div>

        {featuredGames && featuredGames.length > 0 && (
          <div className={styles.showcase}>
            {featuredGames.slice(0, 3).map((game, i) => (
              <div
                key={game.id}
                className={`${styles.showcaseCard} ${i === 0 ? styles.main : ''}`}
                onClick={() => onPlay(game)}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {game.thumbnail_url ? (
                  <img src={game.thumbnail_url} alt={game.title} className={styles.showcaseImg} />
                ) : (
                  <div className={styles.showcaseFallback}>🎮</div>
                )}
                <div className={styles.showcaseOverlay}>
                  <span className={styles.showcaseTitle}>{game.title}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
