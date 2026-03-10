import { useState } from 'react'
import styles from './Header.module.css'

export default function Header({ onSearch, searchQuery }) {
  const [inputVal, setInputVal] = useState(searchQuery || '')

  function handleChange(e) {
    setInputVal(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🎮</span>
          <span className={styles.logoText}>XTREME<span className={styles.logoAccent}>GAMES</span></span>
        </a>

        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search games..."
            value={inputVal}
            onChange={handleChange}
            className={styles.searchInput}
          />
          {inputVal && (
            <button className={styles.clearBtn} onClick={() => { setInputVal(''); onSearch('') }}>✕</button>
          )}
        </div>

        <nav className={styles.nav}>
          <a href="#featured" className={styles.navLink}>🔥 Featured</a>
          <a href="#all-games" className={styles.navLink}>🕹️ All Games</a>
        </nav>
      </div>
    </header>
  )
}
