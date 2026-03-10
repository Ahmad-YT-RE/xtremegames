import styles from './CategoryBar.module.css'

const CATEGORY_ICONS = {
  All: '🎮',
  Action: '⚔️',
  Puzzle: '🧩',
  Racing: '🏎️',
  Sports: '⚽',
  Adventure: '🗺️',
  Arcade: '👾',
  Strategy: '♟️',
  Shooting: '🎯',
  Platformer: '🦘',
  Casual: '🎲',
}

export default function CategoryBar({ categories, active, onSelect }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {categories.map(cat => (
          <button
            key={cat}
            className={`${styles.pill} ${active === cat ? styles.active : ''}`}
            onClick={() => onSelect(cat)}
          >
            <span>{CATEGORY_ICONS[cat] || '🎮'}</span>
            <span>{cat}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
